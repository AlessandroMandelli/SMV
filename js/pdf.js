import { surveyEntries, preventiveGroups, maintenanceEntries, allPhotos } from "./surveys.js";
import { VERSION } from "./config.js";
import { ROAD_SIZE, ROAD_POINTS, DOCUMENT_MAP_WIDTH, mapAssets } from "./road.js";
import { photoGroups, photoTitle } from "./photo-stages.js";
import {
  COMMON,
  METHODS,
  ROLES,
  STATUSES,
  windowsForRisk,
  immediateRows,
  displayDate,
  measureText,
  baseName,
  diagnosisHasContent,
  isGeneralBold,
} from "./model.js";
import {
  PdfReport,
  Flow,
  PAGE,
  BODY_WIDTH,
  TYPE,
  singleLeading,
  COLORS,
  hasText,
  riskColor,
} from "./pdf-layout.js";

const files = new Map();
async function resource(path) {
  if (!files.has(path))
    files.set(
      path,
      fetch(path)
        .then((response) => {
          if (!response.ok) throw Error("Risorsa PDF non disponibile: " + path);
          return response.arrayBuffer();
        })
        .catch((error) => {
          files.delete(path);
          throw error;
        }),
    );
  return new Uint8Array(await files.get(path));
}
let dependencies;
function loadScript(src, globalName) {
  if (window[globalName]) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.async = true;
    script.src = src;
    script.onload = () =>
      window[globalName]
        ? resolve()
        : reject(Error("Libreria PDF non inizializzata."));
    script.onerror = () => {
      script.remove();
      reject(
        Error(
          "Caricamento PDF non riuscito. Apri il sito GitHub Pages con connessione e riprova.",
        ),
      );
    };
    document.head.append(script);
  });
}
async function libraries() {
  if (!dependencies)
    dependencies = Promise.all([
      loadScript("./vendor/pdf-lib.min.js", "PDFLib"),
      loadScript("./vendor/fontkit.umd.min.js", "fontkit"),
    ]).catch((error) => {
      dependencies = null;
      throw error;
    });
  await dependencies;
}

const HISTORY_TITLE = "3. STORICO MANUTENTIVO";
const CONDITION_TITLE = "4. STATO CONSERVATIVO ATTUALE";
const DIAGNOSIS_TITLE = "5. DIAGNOSTICA DEL DEGRADO E PRIORITÀ DI INTERVENTO";
const IMMEDIATE_TITLE = "INTERVENTI ESEGUITI";
const PREVENTIVE_TITLE = "AZIONI PREVENTIVE";
const actionHasContent = (action) =>
  Object.entries(action).some(([key, value]) => key !== "id" && hasText(value));

function identification(report, state, assets) {
  const { page } = report.page("first");
  const left = PAGE.margin,
    columnWidth = 371.2,
    textX = left + 92;
  // Partenza della prima pagina come nel Word: margine di 28,8 pt,
  // loghi in linea e titolo sul bordo superiore della composizione.
  const logoTop = PAGE.margin + 25.95;
  report.image(page, report.images.anniversary, left, PAGE.margin + 1.95, 70.6, 15);
  report.image(page, report.images.logo, left, logoTop, 70.6, 108.5);
  report.text(page, "SCHEDA DI ISPEZIONE PERIODICA", textX, PAGE.margin, {
    size: 13,
    bold: true,
    color: COLORS.green,
  });
  let headerY = PAGE.margin + 26.6;
  for (const [label, value] of [
    ["ID Scheda:", state.general.id],
    ["Data:", displayDate(state.general.date)],
    ["Ora:", state.general.time],
  ]) {
    if (!hasText(value)) continue;
    const valueSize = label === "ID Scheda:" ? 12 : TYPE.body;
    const boldValue = label === "ID Scheda:" && isGeneralBold(state, "id");
    const valueWidth = 266.2 - report.width(label, TYPE.body, true) - 5;
    const height = Math.max(
      14.5,
      report.wrap(value, valueWidth, valueSize, boldValue).length * Math.max(TYPE.leading, singleLeading(valueSize)) + 3,
    );
    report.rect(page, textX - 1, headerY - 2, 271.2, height, {
      fill: "#d9d9d9",
    });
    report.label(page, label, value, textX, headerY, 266.2, {
      minHeight: height,
      boldValue, valueSize,
    });
    headerY += height;
  }
  headerY = Math.max(PAGE.margin + 66.2, headerY + 8);
  report.text(page, "Operatore: " + COMMON.operator, textX, headerY, {
    bold: true,
  });
  headerY += 15;
  const address = `${COMMON.company} – ${COMMON.address}`;
  const addressLines = report.wrap(address, columnWidth - 92, 8);
  addressLines.forEach((line, i) =>
    report.text(page, line, textX, headerY + i * 10, { size: 8 }),
  );
  headerY += addressLines.length * 10 + 1;
  for (const info of [COMMON.email, "PEC – " + COMMON.pec]) {
    report.text(page, info, textX, headerY, { size: 8 });
    headerY += 11.2;
  }
  const top = Math.max(logoTop + 108.5 + 16, headerY + 20);
  report.band(page, "1. IDENTIFICAZIONE DEL BENE", top, left, columnWidth);
  const flow = new Flow(
    report,
    "inspection",
    {},
    { page, x: left, width: columnWidth, y: top + 30, firstColumn: true },
  );
  const fields = [
    ["Oggetto:", state.general.object, "object"],
    ["Cronologia:", state.general.chronology],
    ["Autore:", state.general.author],
  ];
  fields.forEach(([label, value, key]) =>
    flow.paragraph(label, value, { boldValue: isGeneralBold(state, key) }),
  );
  const measureRow = (label, value, x, width) =>
    report.label(flow.page, label, value, x, flow.y, width, {
      minHeight: 17.4,
    });
  if ([state.general.altitude, state.general.distance].some(hasText)) {
    flow.ensure(18);
    measureRow("Quota s.l.m.:", measureText(state.general.altitude), flow.x, 125);
    measureRow("Distanza Santuario:", measureText(state.general.distance), flow.x + 131, flow.width - 131);
    flow.y += 17.4;
  }
  flow.paragraph("Complesso:", state.general.complex);
  flow.paragraph("Ente Proprietario:", state.general.owner);
  flow.y = Math.max(flow.firstColumn ? top + 150.5 : flow.y + 8, flow.y + 12);
  flow.section("2. SOGGETTO E DATI TECNICO-DIMENSIONALI", 18);
  flow.paragraph("Soggetto:", state.general.subject, {
    keepTogether: false,
  });
  // Un'unica riga con le tre dimensioni; i valori lunghi vanno a capo nei campi.
  const dimensions = [
    ["H:", state.general.height, 150], ["L:", state.general.width, 90],
    ["P:", state.general.depth, flow.width - 240],
  ].filter(([, value]) => hasText(value));
  if (dimensions.length) {
    flow.y += TYPE.leading;
    flow.ensure(18);
    const total = dimensions.reduce((sum, [, , width]) => sum + width, 0);
    let x = flow.x, max = 17.4;
    dimensions.forEach(([label, value, weight], i) => {
      const width = weight / total * flow.width;
      max = Math.max(max, report.label(flow.page, (i ? "" : "Dimensioni: ") + label,
        measureText(value), x, flow.y, width, { minHeight: 17.4 }));
      x += width;
    });
    flow.y += max;
  }

  const frame = { x: 428.8, top: 28.8, width: 334.4, height: 523.2 };
  report.rect(page, frame.x, frame.top, frame.width, frame.height, {
    fill: "#f8faf9",
    border: COLORS.green,
    borderWidth: 0.75,
  });
  const mapTitle = "LOCALIZZAZIONE BENE";
  report.text(
    page,
    mapTitle,
    frame.x + (frame.width - report.width(mapTitle, 11, true)) / 2,
    PAGE.margin + 4.2,
    { size: 11, bold: true, color: COLORS.green },
  );
  const map = {
    x: frame.x + (frame.width - DOCUMENT_MAP_WIDTH) / 2,
    top: PAGE.margin + 24.45,
    width: DOCUMENT_MAP_WIDTH,
    height: DOCUMENT_MAP_WIDTH * ROAD_SIZE.height / ROAD_SIZE.width,
  };
  report.image(page, report.images.map, map.x, map.top, map.width, map.height);
  if (state.assetId === "strada")
    for (let i = 1; i < ROAD_POINTS.length; i++) {
      const point = ([x, y]) => ({
        x: map.x + (x / ROAD_SIZE.width) * map.width,
        y: PAGE.height - map.top - (y / ROAD_SIZE.height) * map.height,
      });
      page.drawLine({
        start: point(ROAD_POINTS[i - 1]),
        end: point(ROAD_POINTS[i]),
        thickness: 2.1,
        color: report.color("#d90d14"),
        lineCap: 1,
        opacity: 0.9,
      });
    }
  const markerSize = 17.4 * map.width / ROAD_SIZE.width;
  mapAssets(assets, state.assetId)
    .forEach((asset) =>
      report.checkbox(
        page,
        map.x + (asset.x / 100) * map.width - markerSize / 2,
        map.top + (asset.y / 100) * map.height - markerSize / 2,
        "",
        asset.id === state.assetId,
        { size: markerSize },
      ),
    );
  return flow;
}

function historyAndCondition(flow, state) {
  const firstRestoration = state.history.restorations.find(row => [row.date, row.action].some(hasText));
  const firstHistory = firstRestoration || state.history.maintenance.find(row => [row.date, row.action].some(hasText));
  const firstHistoryHeight = firstHistory ? 18 +
    (hasText(firstHistory.date) ? flow.paragraphHeight("Data:", firstHistory.date) : 0) +
    (hasText(firstHistory.action) ? TYPE.leading + flow.paragraphHeight("", firstHistory.action) : 0) +
    TYPE.leading : 18;
  flow.section(HISTORY_TITLE, Math.min(firstHistoryHeight, flow.freshHeight() - 32));
  for (const [key, title] of [
    ["restorations", "Interventi di RESTAURO precedenti"],
    ["maintenance", "Interventi di MANUTENZIONE precedenti"],
  ]) {
    const rows = state.history[key].filter((r) =>
      [r.date, r.action].some(hasText),
    );
    if (key === "maintenance" && rows.length && firstRestoration) flow.y += TYPE.leading;
    for (const [index, row] of rows.entries()) {
      const titleHeight = index === 0 ? 18 : 0;
      const height =
        titleHeight +
        (hasText(row.date)
          ? flow.paragraphHeight("Data:", row.date)
          : 0) +
        (hasText(row.action)
          ? TYPE.leading + flow.paragraphHeight("", row.action)
          : 0) +
        TYPE.leading;
      // I testi superiori a una pagina iniziano con titolo, data ed etichetta,
      // poi proseguono al margine sinistro senza lasciare un titolo isolato.
      const minimum = titleHeight + (hasText(row.date) ? flow.paragraphHeight("Data:", row.date) : 0) +
        (hasText(row.action) ? TYPE.leading * 2 : 0) + TYPE.leading;
      flow.ensure(height <= flow.freshHeight() ? height : minimum);
      if (index === 0) {
        flow.report.text(flow.page, title, flow.x, flow.y, { bold: true });
        flow.y += titleHeight;
      }
      flow.paragraph("Data:", row.date);
      if (hasText(row.action)) {
        flow.paragraph("Azione:", "", { showEmpty: true, after: 0 });
        flow.paragraph("", row.action, { keepTogether: false });
      }
      flow.y += TYPE.leading;
    }
  }
  const conditionRows = state.conditions.filter(
    (r) => [r.date, r.subject, r.exposure, r.assessment].some(hasText) || r.methods.length,
  );
  // L'ultima riga della metodologia ha la stessa distanza dalla valutazione
  // che separa le righe Soggetto ed Esposizione.
  const methodHeight = TYPE.leading + 6 +
    (flow.report.choiceLines(METHODS, flow.width - 124).length - 1) * 16;
  const conditionHeight = row =>
      flow.paragraphHeight("Data del rilievo:", displayDate(row.date)) +
      flow.paragraphHeight("Soggetto:", row.subject) +
      flow.paragraphHeight("Esposizione:", row.exposure) +
      flow.paragraphHeight("Valutazione Sintetica:", row.assessment) +
      (row.methods.length ? methodHeight : 0);
  flow.section(CONDITION_TITLE, conditionRows.length
    ? Math.min(conditionHeight(conditionRows[0]), flow.freshHeight() - 32) : 0);
  for (const [index, row] of conditionRows.entries()) {
    if (index) flow.y += TYPE.leading * 2;
    const height = conditionHeight(row);
    flow.ensure(Math.min(height, flow.freshHeight()));
    flow.paragraph("Data del rilievo:", displayDate(row.date));
    flow.paragraph("Soggetto:", row.subject);
    flow.paragraph("Esposizione:", row.exposure);
    if (row.methods.length) {
      flow.ensure(methodHeight);
      flow.report.text(flow.page, "Metodologia Ispezione:", flow.x, flow.y, {
        bold: true,
      });
      flow.report.choices(
        flow.page,
        METHODS,
        row.methods,
        flow.x + 124,
        flow.y,
        flow.width - 124,
      );
      flow.y += methodHeight;
    }
    flow.paragraph("Valutazione Sintetica:", row.assessment);
  }
  if (conditionRows.length) flow.y += 6;
}
function diagnostics(flow, state) {
  const rows = state.diagnosis
    .filter(diagnosisHasContent)
    .map((r) => [
      r.reference,
      r.area,
      r.element,
      r.pathology,
      r.causes,
      r.risk,
      displayDate(r.detectedDate),
      displayDate(r.resolvedDate),
    ]);
  const weights = [50, 115, 115, 210, 190, 105, 100, 100];
  const total = weights.reduce((a, b) => a + b, 0);
  const firstHeight = rows.length
    ? Math.max(
        ...rows[0].map(
          (value, i) =>
            flow.report.wrap(value, (weights[i] / total) * flow.width - 8)
              .length,
        ),
      ) *
        TYPE.leading +
      8
    : 0;
  flow.section(
    DIAGNOSIS_TITLE,
    rows.length ? 32 + Math.min(firstHeight, flow.freshHeight() - 64) : 0,
  );
  flow.table(
    [
      "ID",
      "Macro-Area",
      "Elemento",
      "Patologia Riscontrata",
      "Cause Principali",
      "Livello di Rischio",
      "Data del rilievo",
      "Risolto in data",
    ],
    rows,
    weights,
    { riskColumn: 5 },
  );
}
function priorities(flow, state) {
  for (const row of state.priorities.filter((r) =>
    [r.risk, r.window, r.anomalies].some(hasText),
  )) {
    const r = flow.report,
      choiceX = flow.x + 180;
    const options = windowsForRisk(row.risk);
    const choiceHeight = hasText(row.window)
      ? r.choiceLines(options, flow.width - 188).length * 16
      : 0;
    const anomalyTop = hasText(row.window) ? 44 + choiceHeight + 4 : 46;
    const anomalyLines = hasText(row.anomalies)
      ? r.wrap(row.anomalies, flow.width - 16)
      : [];
    const total = Math.max(
      64,
      anomalyTop + anomalyLines.length * TYPE.leading + 22,
    );
    if (total <= flow.freshHeight()) flow.ensure(total);
    let offset = 0,
      first = true;
    while (first || offset < anomalyLines.length) {
      first = false;
      if (flow.y + anomalyTop + 20 > PAGE.bottom) flow.next();
      const take = Math.max(
        1,
        Math.floor((PAGE.bottom - flow.y - anomalyTop - 22) / TYPE.leading),
      );
      const count = Math.min(take, anomalyLines.length - offset);
      const height = Math.max(64, anomalyTop + count * TYPE.leading + 22);
      r.rect(flow.page, flow.x, flow.y, flow.width, height, {
        fill: COLORS.priority,
        border: COLORS.green,
        borderWidth: 0.6,
      });
      r.text(
        flow.page,
        "INDICE DI PRIORITÀ E TEMPISTICHE DI INTERVENTO" +
          (row.diagnosisId ? " · PRIORITÀ " + (state.diagnosis.find(source => source.id === row.diagnosisId)?.reference || "") : ""),
        flow.x + 4,
        flow.y + 4,
        { bold: true },
      );
      if (hasText(row.risk)) {
        r.text(flow.page, "Grado d'Urgenza:", flow.x + 4, flow.y + 28, {
          bold: true,
        });
        r.text(flow.page, row.risk, flow.x + 104, flow.y + 28, {
          color: riskColor(row.risk),
        });
      }
      if (hasText(row.window)) {
        if (hasText(row.risk))
          r.text(flow.page, ">>>", flow.x + 150, flow.y + 28, { bold: true });
        r.text(
          flow.page,
          "Finestra d'Intervento Programmata:",
          choiceX,
          flow.y + 28,
          { bold: true },
        );
        r.choices(
          flow.page,
          options,
          row.window,
          choiceX,
          flow.y + 44,
          flow.width - 188,
        );
      }
      if (anomalyLines.length) {
        r.text(flow.page, "Anomalie attese:", flow.x + 8, flow.y + anomalyTop, {
          bold: true,
        });
        // Testo sotto l'etichetta per mantenere tutta la larghezza disponibile.
        anomalyLines
          .slice(offset, offset + count)
          .forEach((line, i) =>
            r.text(
              flow.page,
              line,
              flow.x + 8,
              flow.y + anomalyTop + 14 + i * TYPE.leading,
            ),
          );
      }
      flow.y += height + 12;
      offset += count;
      if (offset < anomalyLines.length) flow.next();
    }
  }
}
async function photographs(flow, state) {
  const photos = allPhotos(state);
  flow.box("Note aggiuntive:", state.inspectionNotes, { minHeight: 60, anchorBottom: true });
  if (!photos.length) return;
  const r = flow.report, gap = 12, width = (BODY_WIDTH - gap) / 2;
  const dated = surveyEntries(state).length > 1;
  for (const stage of photoGroups(photos)) {
  const photos = stage.photos;
  const groups = dated ? [...new Set(photos.map(p => p.surveyDate || ""))].map(date =>
    ({ date, photos: photos.filter(p => (p.surveyDate || "") === date) })) : [{ date: "", photos }];
  for (const group of groups) {
    const top = dated ? 82 : 65;
    const height = (PAGE.bottom - top - gap) / 2;
    // Didascalie molto lunghe proseguono in uno spazio successivo, senza tagli.
    const slots = [];
    for (const photo of group.photos) {
      const lines = photo.caption?.trim() ? r.wrap(photo.caption, width) : [];
      const limit = Math.max(1, Math.floor((height - 65) / TYPE.leading));
      slots.push({ photo, lines: lines.slice(0, limit), first: true });
      const continuation = Math.floor((height - 25) / TYPE.leading);
      for (let i = limit; i < lines.length; i += continuation)
        slots.push({ photo, lines: lines.slice(i, i + continuation), first: false });
    }
    for (let offset = 0; offset < slots.length; offset += 4) {
      flow.next();
      flow.section(photoTitle(stage));
      if (dated && hasText(group.date)) r.text(flow.page, "Sopralluogo del " + displayDate(group.date), PAGE.margin, 57, { bold: true });
      for (const [slot, item] of slots.slice(offset, offset + 4).entries()) {
        const { photo, lines, first } = item;
        const x = PAGE.margin + (slot % 2) * (width + gap), y = top + Math.floor(slot / 2) * (height + gap);
        let textTop = y;
        if (first) {
          const image = await r.photoImage(photo);
          const imageHeight = height - (lines.length + 1) * TYPE.leading - 8;
          const scale = Math.min(width / image.width, imageHeight / image.height);
          r.image(flow.page, image, x + (width - image.width * scale) / 2,
            y + (imageHeight - image.height * scale) / 2, image.width * scale, image.height * scale);
          textTop = y + imageHeight + 5;
        }
        const date = displayDate(photo.insertedDate || photo.surveyDate);
        if (hasText(date)) r.text(flow.page, (first ? "Inserita il " : "Didascalia (segue) · ") + date, x, textTop);
        lines.forEach((line, i) => r.text(flow.page, line, x, textTop + (i + 1) * TYPE.leading));
      }
    }
  }
  }
}

function immediate(report, state) {
  const rows = maintenanceEntries(state).filter((r) =>
    [r.area, r.action, r.date].some(hasText),
  );
  const flow = new Flow(report, "immediate", {
    date: state.immediate.date,
  });
  const dated = surveyEntries(state).length > 1;
  flow.section(IMMEDIATE_TITLE, rows.length ? 20 : 0);
  rows.forEach((row) => {
    const action = row.action?.trimStart() || "";
    const headers = ["ID", "Macro-Area", "Elemento", "Patologia", "Cause principali", "Eseguito in data"];
    const values = [row.reference, row.area, row.element, row.pathology, row.causes,
      displayDate(row.date || state.immediate.executedDate)];
    const weights = [700, 2700, 2700, 3860, 3100, 1900];
    const total = weights.reduce((sum, width) => sum + width, 0);
    const widths = weights.map(width => width / total * flow.width - 8);
    const tableHeight = Math.max(20, ...headers.map((text, i) =>
      report.wrap(text, widths[i], 9.5, true).length * TYPE.leading + 8)) +
      Math.max(...values.map((text, i) => report.wrap(text, widths[i]).length)) * TYPE.leading + 20;
    const height = tableHeight +
      (dated ? flow.paragraphHeight("Sopralluogo:", displayDate(row.surveyDate)) : 0) +
      (hasText(action)
        ? TYPE.leading + flow.paragraphHeight("", action)
        : 0) +
      12;
    // Le date differenti non interrompono il flusso. Teniamo insieme una voce
    // che entra in una pagina; quelle più lunghe proseguono subito dopo.
    const keepTogether = height <= flow.freshHeight();
    flow.ensure(keepTogether ? height : 18);
    if (dated) flow.paragraph("Sopralluogo:", displayDate(row.surveyDate), { keepTogether });
    flow.table(headers, [values], weights);
    if (hasText(action)) {
      flow.ensure(TYPE.leading * 2);
      flow.paragraph("Azioni condotte in loco:", "", { showEmpty: true, after: 0 });
      flow.paragraph("", action, { keepTogether: false });
    }
    flow.y += 12;
  });
  flow.box("Note aggiuntive:", state.immediate.notes, {
    minHeight: 80, anchorBottom: true,
  });
}
function actionPackage(flow, action) {
  const r = flow.report;
  const entries = [
    ["Descrizione:", action.description, 0],
    ["Azione:", action.action?.trimStart(), 1],
    ["Obiettivo:", action.objective, 1],
    ["Operatore:", action.operator, 1],
  ].filter(([, value]) => hasText(value));
  const height =
    entries.reduce(
      (h, [label, value, level]) =>
        h + flow.paragraphHeight(label, value, { indent: level ? 72 : 36 }),
      0,
    ) +
    (hasText(action.risk) || hasText(action.window) ? 40 : 0) +
    (action.role ? 56 : action.status ? 24 : 0);
  flow.ensure(Math.min(height, flow.freshHeight()));
  if (hasText(action.risk) || hasText(action.window)) {
    const options = windowsForRisk(action.risk);
    const choiceHeight = hasText(action.window)
      ? r.choiceLines(options, flow.width - 188).length * 16
      : 0;
    flow.ensure(24 + choiceHeight);
    if (hasText(action.risk)) {
      r.text(flow.page, "Grado d'Urgenza:", flow.x + 4, flow.y, { bold: true });
      r.text(flow.page, action.risk, flow.x + 104, flow.y, {
        color: riskColor(action.risk),
      });
    }
    if (hasText(action.window)) {
      if (hasText(action.risk))
        r.text(flow.page, ">>>", flow.x + 150, flow.y, { bold: true });
      r.text(flow.page, "Finestra d'Intervento:", flow.x + 180, flow.y, {
        bold: true,
      });
      r.choices(
        flow.page,
        options,
        action.window,
        flow.x + 180,
        flow.y + 16,
        flow.width - 188,
      );
    }
    flow.y += 24 + choiceHeight;
  }
  entries.forEach(([label, value, level]) => {
    const indent = level ? 72 : 36;
    const h = flow.paragraphHeight(label, value, { indent, labelSize: 10 });
    flow.ensure(Math.min(h, flow.freshHeight()));
    flow.page.drawCircle({
      x: flow.x + (level ? 56 : 20),
      y: PAGE.height - flow.y - 5,
      size: level ? 1.8 : 1.9,
      borderColor: r.color(COLORS.ink),
      borderWidth: 0.6,
      ...(!level ? { color: r.color(COLORS.ink) } : {}),
    });
    flow.paragraph(label, value, {
      indent,
      labelSize: 10,
    });
  });
  if (action.role || action.status) {
    flow.ensure(action.role ? 56 : 24);
    if (action.role)
      ROLES.forEach((label, i) =>
        r.checkbox(
          flow.page,
          flow.x + 72,
          flow.y + i * 16,
          label,
          label === action.role,
          { fontSize: 10 },
        ),
      );
    if (action.status) {
      r.text(flow.page, "Stato:", flow.x + 312.5, flow.y, {
        bold: true,
        size: 10,
      });
      STATUSES.forEach((label, i) =>
        r.checkbox(
          flow.page,
          flow.x + [355.1, 440.3, 539.7][i],
          flow.y,
          label,
          label === action.status,
          { fontSize: 10 },
        ),
      );
    }
    flow.y += action.role ? 56 : 24;
  }
  flow.y += 12;
}
function preventive(report, state) {
  const rows = preventiveGroups(state);
  const flow = new Flow(report, "preventive", { date: state.preventive.date });
  flow.section(PREVENTIVE_TITLE, rows.length ? 40 : 0);
  rows.forEach((row, index) => {
    const actions = row.actions.filter(actionHasContent);
    const headers = ["ID", "Macro-Area", "Elemento", "Patologia Riscontrata", "Cause Principali", "Data del rilievo", "Risolto in data"];
    const values = [row.reference, row.area, row.element, row.pathology, row.causes, displayDate(row.detectedDate), displayDate(row.resolvedDate)];
    const weights = [650, 2200, 2200, 3300, 2600, 1800, 1800];
    const sum = weights.reduce((total, width) => total + width, 0);
    const contextHeight =
      Math.max(
        ...values.map(
          (value, i) =>
            report.wrap(value, (weights[i] / sum) * flow.width - 8).length,
        ),
      ) *
        TYPE.leading +
      40;
    const actionHeight = actions.reduce(
      (total, a) =>
        total +
        ["description", "action", "objective", "operator"].reduce(
          (n, key) =>
            n +
            (hasText(a[key])
              ? flow.paragraphHeight(key + ":", a[key], { indent: 72 })
              : 0),
          0,
        ) +
        (a.risk || a.window ? 40 : 0) +
        (a.role ? 56 : a.status ? 24 : 0) +
        12,
      0,
    );
    const height = contextHeight + actionHeight;
    if (index)
      flow.ensure(
        height <= flow.freshHeight()
          ? height
          : Math.min(contextHeight + 40, flow.freshHeight()),
      );
    flow.paragraph("Azioni preventive programmate il", displayDate(row.programmedDate));
    if (values.some(hasText))
      flow.table(headers, [values], weights, { rowFill: row.resolvedDate ? "#e4f3e6" : null });
    actions.forEach((action) => actionPackage(flow, action));
    flow.y += 8;
  });
  flow.box("Note aggiuntive:", state.preventive.notes, {
    minHeight: 80, anchorBottom: true,
  });
}

export async function makePdf(state, assets, { layout = false, includePdf = false } = {}) {
  await libraries();
  const api = window.PDFLib,
    pdf = await api.PDFDocument.create();
  pdf.registerFontkit(window.fontkit);
  const sources = new WeakMap();
  if (layout) for (const method of ["embedPng", "embedJpg"]) {
    const embed = pdf[method].bind(pdf);
    pdf[method] = async data => {
      const image = await embed(data);
      sources.set(image, { data, extension: method === "embedPng" ? "png" : "jpg" });
      return image;
    };
  }
  const fontPaths = {
    regular: "source-arial.ttf",
    bold: "source-arial-bold.ttf",
    fallback: "sans-regular.ttf",
    fallbackBold: "sans-bold.ttf",
  };
  const fonts = Object.fromEntries(
    await Promise.all(
      Object.entries(fontPaths).map(async ([key, file]) => [
        key,
        await pdf.embedFont(await resource("./assets/" + file), {
          subset: true,
        }),
      ]),
    ),
  );
  const imagePaths = {
    anniversary: "branding/anniversary.png",
    logo: "branding/logo.jpg",
    footer: "branding/footer.jpg",
    map: "map.jpg",
  };
  const images = Object.fromEntries(
    await Promise.all(
      Object.entries(imagePaths).map(async ([key, file]) => [
        key,
        file.endsWith(".png")
          ? await pdf.embedPng(await resource("./assets/" + file))
          : await pdf.embedJpg(await resource("./assets/" + file)),
      ]),
    ),
  );
  const report = new PdfReport(pdf, api, fonts, images, state, layout ? { sources } : null);
  const inspection = identification(report, state, assets);
  // La planimetria resta nella prima pagina; materiali e storico proseguono
  // nello stesso flusso a tutta larghezza, a partire dalla pagina seguente.
  inspection.next();
  if (hasText(state.general.materials)) {
    inspection.paragraph("Materie e Tecniche:", "", { showEmpty: true });
    inspection.paragraph("", state.general.materials, { keepTogether: false });
    inspection.y += TYPE.leading * 2;
  }
  historyAndCondition(inspection, state);
  diagnostics(inspection, state);
  priorities(inspection, state);
  await photographs(inspection, state);
  immediate(report, state);
  preventive(report, state);
  report.finish();
  const documentLayout = layout ? { pages: [...report.layoutPages.values()], tables: report.tables } : null;
  if (layout && !includePdf) return documentLayout;
  pdf.setTitle(baseName(state, assets));
  pdf.setAuthor(COMMON.company);
  pdf.setCreator("Schede Restauro " + VERSION);
  const blob = new Blob([await pdf.save()], { type: "application/pdf" });
  return layout ? { layout: documentLayout, pdf: blob } : blob;
}
