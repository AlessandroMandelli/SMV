/** Collegamenti per identificativo, indipendenti dall'ordine e dal nome delle voci. */
export const SURFACES = Object.freeze([
  { key: "internal", title: "Superfici interne", exposure: "Interna" },
  { key: "external", title: "Superfici esterne", exposure: "Esterna" },
]);
export const subjectRecord = (surface = "internal") => ({
  id: crypto.randomUUID(), surface, name: "", materials: "",
});
export const exposureFor = subject => SURFACES.find(group => group.key === subject?.surface)?.exposure || "";
export const activeSubjects = state => SURFACES.flatMap(group =>
  (state.subjects || []).filter(row => row.surface === group.key && row.name.trim()));
const norm = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const matchSubject = (rows, value) => {
  const key = norm(value);
  return rows.find(row => norm(row.name) === key) || rows.find(row => key.startsWith(norm(row.name) + " "));
};

/** Importazione conservativa: il testo non assegnabile rimane nelle note materiali. */
export function migrateSubjects(state, input) {
  if (input.subjects !== undefined && !Array.isArray(input.subjects)) throw Error("Elenco dei soggetti non valido.");
  if (Array.isArray(input.subjects)) {
    state.subjects = input.subjects.map(row => {
      if (!row || typeof row.id !== "string" || !row.id ||
          !SURFACES.some(group => group.key === row.surface) ||
          typeof row.name !== "string" || typeof row.materials !== "string")
        throw Error("Soggetto JSON non valido.");
      return { id: row.id, surface: row.surface, name: row.name, materials: row.materials };
    });
    if (new Set(state.subjects.map(row => row.id)).size !== state.subjects.length)
      throw Error("Identificativi dei soggetti duplicati.");
    state.materialsNotes = typeof input.materialsNotes === "string" ? input.materialsNotes : "";
  } else {
    state.subjects = [];
    const add = (name, surface) => {
      const id = "legacy-subject-" + surface + "-" + encodeURIComponent(norm(name));
      let row = state.subjects.find(item => item.id === id);
      if (!row) { row = { ...subjectRecord(surface), id, name }; state.subjects.push(row); }
      return row;
    };
    let surface = "internal";
    for (const raw of String(state.general.subject || "").split(/\r?\n/)) {
      const line = raw.trim().replace(/^[-•]\s*/, "");
      if (!line) continue;
      if (/^superfici\s+interne\s*:?$/i.test(line)) { surface = "internal"; continue; }
      if (/^superfici\s+esterne\s*:?$/i.test(line)) { surface = "external"; continue; }
      add(line, surface);
    }
    // I vecchi stati riunivano soggetto e tipo di esposizione nello stesso campo.
    for (const row of state.conditions) {
      const name = row.subject || row.exposure.replace(/\s+[-–—]\s+esposizione\b.*$/i, "").trim();
      let subject = matchSubject(state.subjects, name);
      if (!subject && name && !/^esposizione\b|^(interna|esterna)$/i.test(name)) {
        subject = add(name, /estern/i.test(row.exposure) ? "external" : "internal");
      }
      if (subject) { row.subjectId = subject.id; row.subject = subject.name; }
      row.legacyExposure = row.legacyExposure || row.exposure;
    }
    const remaining = [];
    for (const raw of String(state.general.materials || "").split(/\r?\n/)) {
      const line = raw.trim().replace(/^[-•]\s*/, "");
      if (!line) { if (remaining.length) remaining.push(""); continue; }
      const split = line.indexOf(":");
      const subject = split >= 0 ? matchSubject(state.subjects, line.slice(0, split)) : null;
      if (subject) subject.materials += (subject.materials ? "\n" : "") + line.slice(split + 1).trim();
      else remaining.push(raw);
    }
    state.materialsNotes = remaining.join("\n").trim();
  }
  for (const group of SURFACES)
    if (!state.subjects.some(row => row.surface === group.key)) state.subjects.push(subjectRecord(group.key));
  if (state.conditions.some(row => row.subjectId && !state.subjects.some(subject => subject.id === row.subjectId)))
    throw Error("Stato conservativo collegato a un soggetto mancante.");
  syncSubjectLinks(state);
}

export function syncSubjectLinks(state, { createConditions = false } = {}) {
  const before = JSON.stringify([state.general.subject, state.general.materials, state.conditions]);
  const rows = activeSubjects(state);
  state.general.subject = SURFACES.map(group => {
    const subjects = rows.filter(row => row.surface === group.key);
    return subjects.length ? group.title.toUpperCase() + "\n" + subjects.map(row => "-" + row.name).join("\n") : "";
  }).filter(Boolean).join("\n\n");
  state.general.materials = [rows.filter(row => row.materials.trim()).map(row =>
    "-" + row.name + ": " + row.materials).join("\n"), state.materialsNotes || ""].filter(Boolean).join("\n\n");
  for (const row of state.conditions) {
    const subject = state.subjects.find(item => item.id === row.subjectId);
    if (subject) { row.subject = subject.name; row.exposure = exposureFor(subject); }
  }
  if (createConditions) for (const subject of rows) {
    if (!state.conditions.some(row => row.subjectId === subject.id)) state.conditions.push({
      id: crypto.randomUUID(), subjectId: subject.id, subject: subject.name,
      exposure: exposureFor(subject), date: state.survey?.date || state.general.date,
      methods: [], assessment: "", legacyExposure: "",
    });
  }
  return before !== JSON.stringify([state.general.subject, state.general.materials, state.conditions]);
}

export function removeSubject(state, index, { correction = false } = {}) {
  const row = state.subjects[index];
  if (!row) return;
  const versions = correction ? [state, ...state.surveys.map(visit => visit.data)] : [state];
  for (const data of versions) {
    data.subjects = data.subjects.filter(subject => subject.id !== row.id);
    data.conditions = data.conditions.filter(condition => condition.subjectId !== row.id);
    syncSubjectLinks(data);
  }
  if (!state.subjects.some(subject => subject.surface === row.surface)) state.subjects.push(subjectRecord(row.surface));
  if (state.updateBaseline) {
    const present = new Set(state.conditions.map(condition => condition.id));
    state.updateBaseline.conditions = state.updateBaseline.conditions.filter(id => present.has(id));
  }
}
