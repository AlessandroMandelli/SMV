# Schede Restauro 3.7

PWA per il Sacro Monte di Varese, utilizzabile offline su desktop e telefono. Esporta PDF, Word modificabile e JSON. Lo ZIP contiene il sito già compilato, pronto per GitHub Pages senza npm o un server applicativo.

## Novità della versione 3.7

- Ripristinata nel Word la scritta Sopralluogo del… sotto il titolo di ogni pagina fotografica delle schede con più sopralluoghi, come nel PDF. Le fotografie sono raggruppate per data del sopralluogo all'interno di ciascuna fase, evitando di attribuire la stessa data a immagini di visite differenti.
- Sotto ogni fotografia resta soltanto la didascalia: la data di inserimento non viene mostrata. Conservati i tre atlanti separati e fino a quattro foto per pagina.
- Versione visualizzata nell'app e negli export: 3.7. Aggiornati bundle e cache per la distribuzione.

## Novità della revisione 3.6.32

- Nel PDF aggiunto un ulteriore paragrafo prima del titolo della sezione 5: la separazione comprende ora due righe vuote, quando la sezione condivide la pagina con il testo precedente.
- Se nella seconda pagina della tabella diagnostica finirebbero più righe di dati che nella prima, titolo e tabella iniziano direttamente nella pagina successiva. Il conteggio usa le righe effettivamente impaginate, comprese le altezze diverse e le continuazioni dei testi lunghi. La regola viene applicata una sola volta prima della stampa, senza creare pagine vuote per tabelle che superano una pagina intera.
- Conservata la regola del cambio pagina della sezione 5 quando il contenuto precedente supera due terzi dell'area utile e il vincolo che mantiene il titolo insieme all'inizio della tabella.
- Nell'app, anche nello storico, e sotto le fotografie del Word e del PDF viene mostrata solo la didascalia, senza la data di inserimento. I metadati originali delle foto rimangono nel JSON e nei riferimenti ai sopralluoghi.

## Novità della revisione 3.6.31

- Nel PDF un paragrafo separa la sezione 5 dalla sezione precedente quando condividono la pagina. Se il contenuto precedente supera due terzi dell'area utile della pagina, la sezione 5 inizia nella pagina successiva.
- Il titolo della sezione 5 resta insieme alle intestazioni e all'inizio della tabella. La decisione del cambio pagina usa le dimensioni effettive delle colonne stampate, anche quando alcune colonne vuote sono omesse. Le righe più lunghe di una pagina possono continuare, iniziando sotto il titolo.
- Nel Word il testo di Azioni condotte in loco inizia sempre nel paragrafo successivo all'etichetta, al margine sinistro, compresa la prima azione. Si conservano paragrafi nativi ed elenchi con trattini.

## Novità della revisione 3.6.30

- Il lucchetto sblocca anche Soggetto ed Esposizione nello Stato conservativo, la colonna Soggetto in Materie e tecniche e il Grado d'urgenza nelle azioni preventive. Le correzioni aggiornano i dati di origine e tutte le copie collegate, compreso lo storico, usando gli identificativi delle voci. I materiali e i rilievi restano associati al soggetto anche quando cambia nome o gruppo di superfici.
- Caricando un JSON, la data proposta per il nuovo sopralluogo è quella di oggi, modificabile. Le date della scheda e dei sopralluoghi precedenti restano conservate.
- Word e PDF omettono i campi vuoti e le relative etichette, compresi Valutazione sintetica e Metodologia senza selezioni. Nelle tabelle vengono omesse le colonne interamente vuote; le celle senza valore restano vuote quando la colonna serve per altre righe.
- Nei due formati gli elenchi hanno uno spazio dopo il trattino. Date, numeri negativi e trattini interni alle parole sono conservati.
- Nel PDF Dimensioni ha un'ulteriore riga di separazione e il testo di Materie e tecniche inizia sotto il titolo, al margine sinistro, come nel Word. La sezione resta nella seconda pagina.
- Nei due formati un ulteriore paragrafo separa gli interventi di restauro da quelli di manutenzione precedenti. Nel PDF la voce Interventi autorizzati da ha la stessa distanza delle voci superiori nelle intestazioni del registro e della programmazione.
- Conservati mappa nella prima pagina, interlinea singola, blocchi dello Stato conservativo uniti, atlanti fotografici separati e footer. Il pacchetto contiene solo l'app, senza schede o fotografie di prova.

## Novità della revisione 3.6.29

- Nell'app i box della tabella Materie e tecniche partono da 40 px, come i campi dei soggetti. Restano campi multilinea ridimensionabili: l'altezza iniziale non limita il testo salvato o esportato.
- Il pulsante Aggiungi rilievo per questo soggetto ha 16 px di spazio sopra, come Aggiungi azione rispetto al blocco precedente.
- Quando il registro degli interventi è vuoto, il messaggio è: Compila "Risolto in data" nella diagnostica per generare un intervento eseguito.
- Nel Word e nel PDF Materie e Tecniche inizia nella seconda pagina, a tutta larghezza. Lo Storico manutentivo prosegue nello stesso flusso dopo due paragrafi di separazione, con cambio pagina solo quando lo spazio lo richiede.
- L'interlinea automatica Word passa da multipla 0,95 a singola (240). Il PDF usa l'interlinea singola delle metriche del font Arial incluso. Le spaziature esatte dei titoli, delle immagini e del footer rimangono dedicate ai rispettivi elementi.
- Le cinquine dello Stato conservativo restano unite e sono separate da due paragrafi, con uno spazio equivalente nel PDF. Nel solo PDF la distanza da Metodologia Ispezione a Valutazione Sintetica coincide con quella da Soggetto a Esposizione.
- Conservati modello JSON, storico, mappa nella prima pagina Word, azioni con trattini, atlanti fotografici separati e footer. Il pacchetto contiene solo l'app, senza dati o fotografie di prova.

## Novità della revisione 3.6.28

- Nell'app i box dei soggetti non ripetono l'etichetta Soggetto. Restano i due gruppi Superfici interne e Superfici esterne, i campi inizialmente vuoti e i pulsanti +/−.
- Materie e tecniche usa intestazioni superiori e box nelle righe, compreso il soggetto ereditato. Le etichette delle colonne non si ripetono dentro le celle. Lo stesso vale per tutti i campi della tabella diagnostica 5. Le intestazioni restano visibili anche su telefono, con scorrimento orizzontale della sola tabella.
- La localizzazione Word è un unico riquadro di stampa ancorato al primo paragrafo e posizionato rispetto alla prima pagina, con testo a sinistra. Titolo, mappa e bordo restano insieme. Il testo che continua nelle pagine successive conserva tutta la larghezza utile.
- Nel Word le azioni preventive iniziano sulla stessa riga di Azione:, con trattini letterali e allineamento delle righe successive alla prima azione. Non usano elenchi puntati automatici. Sono conservati i paragrafi nativi, senza interruzioni manuali di riga.
- Nel PDF Azioni condotte in loco rimane sopra il proprio testo, che inizia nella riga sottostante al margine sinistro. Questa impostazione sostituisce quella della 3.6.27 per il solo registro degli interventi.
- Conservati modello JSON, dati anagrafici, collegamenti dei soggetti, storico, tre atlanti fotografici, footer, esportazione ZIP e compressione delle fotografie. Nessuna scheda compilata o fotografia di prova è inclusa nel pacchetto.

## Novità della revisione 3.6.27

- Soggetti inseribili con + e −, in due gruppi: Superfici interne e Superfici esterne. Ogni gruppo parte con un campo vuoto. Le anagrafiche dei beni già presenti nel catalogo sono conservate; non sono inclusi dati o fotografie di esempio.
- Materie e tecniche si compila in una tabella: soggetto ereditato nella prima colonna e testo libero nella seconda. I collegamenti usano identificativi stabili: rinominare una voce conserva materiali e valutazioni.
- Lo stato conservativo riprende automaticamente Soggetto ed Esposizione (Interna/Esterna). Per ogni soggetto è disponibile un primo blocco di valutazione e si possono aggiungere ulteriori rilievi. Le protezioni dei sopralluoghi precedenti e lo sblocco per correggerli rimangono disponibili.
- Nei documenti, Data del rilievo, Soggetto, Esposizione, Metodologia e Valutazione sono mantenuti insieme. I soggetti e i materiali conservano la presentazione a elenco della prima scheda.
- Le continuazioni della prima pagina utilizzano tutta la larghezza utile, senza mantenere la colonna affiancata alla mappa.
- Nel Word ogni a capo del testo è un paragrafo nativo, non un'interruzione manuale. Superfici interne e la prima voce dei materiali iniziano sotto la rispettiva etichetta. Aggiunto un paragrafo vuoto prima di Dimensioni e Materie e Tecniche.
- Nel PDF Azioni condotte in loco e Azione nelle azioni preventive iniziano sulla stessa riga dell'etichetta, ignorando solo gli spazi e gli a capo iniziali del valore per la stampa.
- Tre atlanti indipendenti, con lo stesso funzionamento precedente: ATLANTE FOTOGRAFICO - Prima dell'intervento; ATLANTE FOTOGRAFICO - Durante l'intervento; ATLANTE FOTOGRAFICO - Dopo l'intervento. I titoli mantengono lo sfondo evidenziato. Ogni gruppo compilato inizia su una nuova pagina; ciascuna pagina contiene fino a quattro fotografie. I gruppi vuoti sono omessi interamente, anche quando tutti e tre sono vuoti.
- JSON schema 3: lettura compatibile con gli schemi 1 e 2. Le fotografie delle schede precedenti, prive di fase, sono conservate in Prima dell'intervento. I materiali importati non assegnabili con certezza a un soggetto sono conservati in un campo aggiuntivo modificabile, senza attribuzioni arbitrarie. Anche lo storico mantiene i dati e i metadati fotografici.
- Aggiornati bundle e cache alla 3.6.27. Conservati compressione fotografica, nomi dei file, tema automatico, footer e salvataggio ZIP per più formati.

## Mappa della 3.6.26 conservata

Ingrandita la mappa della prima pagina nel Word e nel PDF: si estende simmetricamente ai lati e verso il basso, mantenendo le proporzioni originali. Il titolo LOCALIZZAZIONE BENE e il bordo superiore della mappa conservano la propria posizione; checkbox e tracciato del Viale rimangono allineati alla planimetria.

## Correzioni già incluse nella 3.6.25

- Riallineato l'inizio della prima pagina PDF al margine superiore del Word: titolo, loghi, ID e localizzazione del bene. La mappa e i relativi checkbox o il tracciato rosso seguono la nuova posizione.
- I blocchi della prima colonna seguono l'intestazione senza lo spazio superiore aggiuntivo. I contenuti lunghi continuano sulle pagine successive. Footer PDF, Word e interfaccia conservano l'impostazione approvata.

## Correzioni già incluse nella 3.6.24

- Nel footer di tutte le pagine PDF, **s.c.ar.l.** e l'intera riga dei dati aziendali sono allineati al filo inferiore della scritta Cròmo. Posizione e dimensioni del logo, font e numerazione sono conservati.
- Il corpo del PDF e l'impaginazione Word rimangono identici alla 3.6.23. La correzione riguarda soltanto la posizione verticale delle due scritte del footer PDF.

## Correzioni già incluse nella 3.6.23

- **Cerca aggiornamenti** è presente in Opzioni sia nella home sia nella compilazione, dopo il separatore e prima di Installa app. Rimane visibile anche quando l'app è già installata; in questo caso il separatore resta presente.
- Il comando salva la bozza, controlla la pubblicazione online, attende che tutti i file siano pronti e che il nuovo aggiornamento controlli la pagina. Poi ricarica l'app e riprende la stessa scheda nella stessa sezione; dalla home ritorna alla home. Fotografie, storico, date e nome personalizzato rimangono conservati.
- Durante la ricerca compaiono **Ricerca in corso…** e, quando necessario, **Aggiornamento in corso…**. Se la versione è già attuale viene mostrato **L'app è già aggiornata**. In caso di connessione assente, download incompleto o salvataggio locale fallito, la scheda resta aperta e si può riprovare. Il controllo ha un limite di attesa per evitare che i pulsanti restino occupati indefinitamente.
- Rimane il controllo automatico al caricamento dell'app; la compilazione non viene ricaricata automaticamente durante il lavoro. Il comando manuale applica anche un aggiornamento già scaricato mentre la finestra mostrava ancora la versione precedente.

## Correzioni già incluse nella 3.6.22

- Nel footer Word, **s.c.ar.l.** e i recapiti sono abbassati al filo inferiore della scritta Cròmo. Il logo conserva posizione e dimensioni; rimangono la riga unica, le tabulazioni e la numerazione automatica. Il footer PDF è invariato.
- **Salva scheda** scarica il solo JSON direttamente. Se vengono scelti due o tre formati, scarica un unico ZIP su tutti i dispositivi, desktop compreso. Il JSON rimane obbligatorio.
- L'intera interfaccia segue automaticamente la modalità chiara o scura del dispositivo/browser, anche quando la preferenza cambia ad app aperta. Sono adattati home, campi, controlli nativi, tabelle, menu, finestre, storico e stati risolti. Mappa e fotografie mantengono i colori originali; Word e PDF conservano il fondo bianco e i propri stili.

## Correzioni già incluse nella 3.6.21

- Il footer completo compare su **tutte le pagine del Word e del PDF**, comprese seconda pagina, fotografie e continuazioni delle tabelle e degli interventi.
- Nel Word, logo Cròmo, scritta **s.c.ar.l.** color oro, recapiti su una sola riga e numerazione a destra riprendono la proposta grafica approvata. Il footer usa tabelle e tabulazioni native di Word; i numeri di pagina rimangono campi automatici.
- Le intestazioni superiori mantengono il comportamento già previsto per ciascuna sezione. La modifica riguarda il footer e conserva i contenuti della 3.6.20.

## Correzioni già incluse nella 3.6.20

- I nomi automatici iniziano con l'oggetto, seguito da ID, `scheda_ispezione_periodica` e data di apertura o aggiornamento, senza ora. Esempio di struttura: `Acquedotto_ID_02.12_2026_scheda_ispezione_periodica_2026-11-09.json`. L'ID effettivo è quello della scheda; l'esempio non cambia gli ID del catalogo. La stessa base è usata per DOCX, PDF, JSON e ZIP. Il nome rimane personalizzabile; riprendere la bozza non aggiorna la data del nome.
- Le fotografie appena scattate o caricate vengono conservate entro **2 MB ciascuna (2.000.000 byte)**. Se necessario vengono compresse in JPEG e ridimensionate; JPEG e PNG già compatibili e sotto il limite mantengono i byte originali, salvo la normalizzazione dell'orientamento EXIF. Il file originale sul dispositivo rimane intatto. Le fotografie già presenti nei JSON importati non vengono ricompresse automaticamente.
- **Rimuovi priorità** elimina soltanto il riquadro della priorità: conserva la riga diagnostica, il livello di rischio, le azioni preventive e gli interventi eseguiti. La priorità rimossa non viene ricreata dopo salvataggio, importazione o un nuovo sopralluogo. La cancellazione esplicita della riga diagnostica conserva invece il comportamento precedente e rimuove le voci collegate.
- Rimossa la filigrana della home su desktop e mobile, senza aggiungere il logo del Sacro Monte. L'immagine inutilizzata non è inclusa nel sito né nella cache.

## Correzioni già incluse nella 3.6.19

- Solo nel PDF, nello storico manutentivo, **Interventi di RESTAURO precedenti** e **Interventi di MANUTENZIONE precedenti** compaiono una sola volta ciascuno, prima del primo intervento della relativa categoria. I titoli non si ripetono per i record successivi o sulle pagine di continuazione.
- Ogni pacchetto Data + Azione è separato dal successivo da almeno una riga vuota. Le azioni restano sotto la propria etichetta, allineate a sinistra. Le categorie prive di interventi compilati non vengono stampate.

## Correzioni già incluse nella 3.6.18

- Se la data della prima scheda è vuota, Word e PDF lasciano vuota anche la data nelle intestazioni del registro di manutenzione immediata e delle azioni preventive. Le etichette Data rimangono. Le date dei singoli rilievi, interventi e programmi non vengono cancellate. Quando la data iniziale è presente, le sezioni mantengono le proprie date indipendenti.
- Il valore dell'ID è a 12 pt nelle tre intestazioni Word e PDF. L'etichetta **ID Scheda:** rimane a 9,5 pt. I grassetti restano quelli previsti; un ID lungo va a capo senza uscire dal suo riquadro.

## Modifiche ai documenti già incluse nella 3.6.17

- Nello storico manutentivo, sia per gli interventi di restauro sia per quelli di manutenzione, il testo compilato inizia sotto l'etichetta **Azione:** ed è allineato a sinistra nel Word e nel PDF. Le righe e gli a capo del testo vengono conservati anche per contenuti lunghi.
- Se non ci sono fotografie, il titolo **6. ATLANTE FOTOGRAFICO** segue la sezione 5 senza un'interruzione di pagina obbligatoria. Se la sezione 5 è vuota, tra i due titoli rimane lo spazio di un paragrafo; se è compilata, il titolo 6 segue i suoi contenuti. Le note generali rimangono nel riquadro a fondo pagina. Anche le fotografie dei sopralluoghi precedenti sono considerate per stabilire se l'atlante è vuoto.

## Anagrafica introdotta nella 3.6.16

- Inserita l'anagrafica dei 23 beni dal file DATI_SMV(1).docx e completata la Terza Fontana secondo le indicazioni dell'utente. Tutti i 24 beni hanno un ID univoco: da 02.01_2026 a 02.24_2026.
- Le nuove schede precompilano Oggetto, ID, Cronologia, Quota e Distanza dal Santuario dove forniti. I campi partono bloccati e si sbloccano con il lucchetto della prima pagina. Per Acquedotto e Viale non sono state inventate quote o distanze.
- Nei campi e nei documenti si conservano le maiuscole del Word. Oggetto e ID sono in grassetto; i valori di cronologia, quota e distanza sono normali. Distanze e quote mantengono il separatore italiano delle migliaia e l'unità di misura.
- La scelta del bene dalla home usa le nuove denominazioni con l'attuale uso di maiuscole e minuscole. Confermate Seconda Fontana, Arco di San Carlo e Terza Fontana, Arco di Sant’Ambrogio.
- La Terza Fontana ha ID 02.24_2026, cronologia XVII secolo, quota 724 m e distanza dal Santuario 938 m.
- Aprire il lucchetto permette di correggere anche i dati forniti dal catalogo. Le correzioni, comprese le cancellazioni di un valore, rimangono dopo salvataggio, ripresa e importazione JSON; non vengono sostituite dai valori iniziali. Nei JSON precedenti si conservano i dati presenti, compresi quelli vuoti; vengono inizializzati soltanto i campi mancanti. Cambiare bene dalla mappa a lucchetto aperto aggiorna i relativi dati anagrafici.

Conservati i checkbox separati di Grotta e VI Cappella, le altre coordinate, il tracciato del Viale, le note sotto al titolo, la colonna Risolto in data e la gestione delle versioni delle azioni preventive. Non vengono eliminati automaticamente i gruppi di azioni ripetuti.

## Pubblicazione

Estrai lo ZIP e carica tutti i file e le cartelle nella radice della repository, sostituendo quelli della versione precedente. `index.html`, `styles.css`, `app.bundle.js`, `sw.js` e `manifest.webmanifest` devono trovarsi accanto alle cartelle `assets`, `js`, `vendor` e `tools`. Non caricare lo ZIP senza estrarlo. Se presente nella vecchia versione, elimina anche `assets/home-landscape.png`, che non è più utilizzato. Attendi il completamento di GitHub Pages. La cache 3.6.29 sostituisce quella precedente senza cancellare la bozza; una scheda in compilazione non viene ricaricata forzatamente. Dalla 3.6.23 puoi applicare il nuovo codice con Opzioni, Cerca aggiornamenti.

Per il primo passaggio dalla 3.6.22, che non contiene il nuovo pulsante, ricarica l'app con connessione, attendi il controllo iniziale e ricaricala di nuovo se mostra ancora la versione precedente. Dalla 3.6.23 in poi puoi usare Cerca aggiornamenti. La ricerca riguarda il percorso da cui hai aperto l'app, anche se la repository ha un nome diverso da SMV.

## Home e compilazione

- **Compila una nuova scheda** avvia la prima ispezione.
- **Carica e aggiorna stato conservativo** importa l'ultimo JSON e avvia un nuovo sopralluogo. La data della visita è conservata nello storico; le note delle visite già esistenti nei vecchi JSON sono mantenute. Il nome automatico assume la data del caricamento, senza ora, secondo la nomenclatura indicata sopra; la data originaria della scheda e gli stati precedenti restano disponibili. Il file importato resta intatto.
- **Riprendi la compilazione** riapre la bozza sullo stesso dispositivo e profilo browser, senza iniziare una visita o aggiornare le date.

Storico manutentivo e stato conservativo hanno schermate distinte. I titoli superiori duplicati e i campi ID/data/oggetto delle sezioni finali non occupano spazio nella compilazione; le corrispondenti intestazioni rimangono nei documenti. Tra nome file e Opzioni si trovano il lucchetto e l'icona cronologia. La cronologia mostra soltanto le versioni precedenti della pagina corrente.

Salva scheda registra lo stato corrente. Non sono necessari pulsanti separati Nuovo sopralluogo o Registra aggiornamento nell'editor. La bozza locale si salva durante la compilazione. L'Info conserva il collegamento SMV approvato; i percorsi tecnici sono relativi e funzionano anche sotto SMV_V5. Installa app scompare quando l'installazione viene rilevata.

Cerca aggiornamenti conserva i dati in IndexedDB e usa soltanto una breve indicazione nella sessione della finestra per riaprire la home o la compilazione dopo la ricarica. Non avvia un nuovo sopralluogo, non aggiunge campi al JSON e non aggiorna le date della scheda. L'indicazione viene consumata una sola volta e scade dopo dieci minuti.

## Blocchi e correzioni definitive

Nella nuova scheda Materie e tecniche è direttamente compilabile. Dopo l'importazione del JSON è bloccato insieme agli altri dati precedenti della prima pagina. Oggetto, ID, Cronologia e gli altri campi forniti dal catalogo, oltre a Complesso ed Ente proprietario, partono protetti anche nella nuova scheda. Il lucchetto della prima pagina permette di correggerli.

- Il lucchetto agisce soltanto sulla pagina visualizzata. Un secondo clic ripristina i blocchi; le altre pagine conservano il proprio stato.
- Dopo un'importazione sono protetti gli interventi pregressi, gli stati conservativi, la diagnostica precedente salvo Risolto in data, le priorità, gli interventi eseguiti, le azioni preventive e le fotografie storicizzate. Le nuove voci restano compilabili.
- Aprire il lucchetto permette correzioni e rimozioni definitive. La stessa voce viene aggiornata o eliminata anche nelle copie storiche, usando il suo identificativo. Il JSON finale non conserva il contenuto errato o gli elementi eliminati. Le immagini eliminate vengono rimosse anche dall'archivio interno quando non hanno più riferimenti.
- I normali aggiornamenti a lucchetto chiuso conservano la storia reale: risolvere oggi un degrado non risolve le visite anteriori. Correggere invece una data già registrata modifica le copie che la riportavano.
- I permessi di sblocco non sono esportati nel JSON. Tornando alla home, creando o importando una scheda e riaprendo l'app vengono ripristinate le protezioni previste.

## Collegamenti con la diagnostica

Le nuove priorità e le azioni preventive sono collegate al degrado tramite identificativo stabile. Il grado d'urgenza eredita il Livello di rischio ed è sempre bloccato, anche a lucchetto aperto: si corregge il rischio nella riga diagnostica. Una finestra d'intervento divenuta incompatibile viene cancellata per permettere una nuova scelta. Non compare Azzera scelta.

Rimuovere una priorità non modifica la diagnostica né le azioni collegate. Le priorità storicizzate rimangono protette dal lucchetto della pagina; rimuoverle a pagina sbloccata elimina la priorità anche dalle copie precedenti, conservando il degrado e le azioni. Una priorità nuova segue il proprio blocco, indipendentemente dalla data del degrado collegato.

Risolto in data genera automaticamente la voce negli interventi eseguiti. Per la visita corrente le azioni condotte in loco sono compilabili; per gli interventi chiusi sono protette. Non c'è un comando per aggiungere manualmente nuovi interventi eseguiti. Gli interventi manuali dei vecchi JSON e le vecchie priorità senza collegamento rimangono disponibili, senza attribuire loro un degrado arbitrario.

Il degrado risolto che era aperto in un sopralluogo precedente mantiene la programmazione originaria: nell'editor la riga della tabella è verde chiaro e contiene la data di risoluzione. Il piano precedente si consulta dall'icona cronologia, senza un riquadro o una tendina aggiuntivi sotto la tabella. Nei documenti il piano viene riportato per intero con la data originaria e la data di risoluzione nell'ultima colonna della tabella, la cui riga è verde chiaro. Le voci inserite e risolte nella loro prima visita restano soltanto negli interventi eseguiti.

## Fotografie e salvataggio

Scatta foto e Carica foto registrano la data locale di inserimento, distinta dalla data dello scatto. Ogni foto ha una didascalia facoltativa multilinea, allineata a sinistra in Arial 9,5 sotto l'immagine. Nei documenti con più sopralluoghi è indicata anche la visita di riferimento. I JSON precedenti senza metadati usano la data e la didascalia disponibili.

Il limite di 2 MB riguarda il peso binario di ogni nuova immagine, non il peso complessivo del JSON: la codifica base64 usata nel JSON occupa più spazio. La compressione verifica il peso effettivo prodotto, riducendo ulteriormente le dimensioni se necessario. I formati diversi da JPEG e PNG vengono convertiti in JPEG quando il browser riesce a leggerli; un'immagine non leggibile non viene aggiunta.

Quando contiene fotografie, l'atlante inizia su una nuova pagina, contiene fino a quattro fotografie per pagina e ripete l'intestazione sulle continuazioni, sia nel PDF sia nel Word. Se è vuoto, viene stampato soltanto il titolo dopo la sezione 5, sulla stessa pagina quando lo spazio lo consente. Didascalie particolarmente lunghe possono richiedere altre pagine. Le didascalie delle visite chiuse sono conservate separatamente dall'immagine; correggerle a lucchetto aperto aggiorna anche le copie precedenti della stessa fotografia.

Salva scheda include sempre il JSON e permette di aggiungere DOCX e PDF. Il JSON non può essere deselezionato. Su tutti i dispositivi, il solo JSON viene scaricato direttamente; due o tre formati sono raccolti in un unico ZIP. Il JSON conserva i dati e lo storico necessari per il sopralluogo successivo.

Le finestre in sovraimpressione si chiudono con la × oppure con un clic o tocco esterno. Durante importazioni e salvataggi in corso resta la protezione contro la chiusura accidentale.

## Documenti

Il PDF mantiene la propria impaginazione. Le tabelle contengono soltanto righe effettivamente compilate, senza riempimenti vuoti; non vengono creati campi di modulo trasparenti. I loghi delle intestazioni superiori e le intestazioni principali compaiono una volta per sezione, con intestazione dell'atlante ripetuta sulle pagine fotografiche. Il footer completo compare invece su tutte le pagine, con posizione costante e numerazione a destra.

Il Word usa tabelle native e immagini in linea: mappa e titoli non dipendono da caselle sovrapposte. Le note hanno un riquadro a fondo pagina, i ruoli sono incolonnati e Stato rimane nella colonna accanto. Gli elenchi usano la numerazione Word; non c'è un pallino davanti a Tecnico manutentore. I testi usano tabulazioni invece di sequenze di spazi per l'allineamento.

Il Word rimane modificabile e scorre con il contenuto: numero di pagine e interruzioni possono differire dal PDF e dall'applicazione usata per aprirlo. Il controllo visivo della revisione usa LibreOffice; la resa nativa in Microsoft Word per Mac resta da confermare. I dati vengono preparati in comune, mentre i due formati hanno generatori distinti. Richiedere soltanto il DOCX non crea un PDF intermedio.

## Manutenzione del codice

I sorgenti leggibili sono in `js/`; per ricompilarli eseguire `npm ci` e `npm run build`. Il sito distribuito funziona senza questi comandi. `assets/beni.json` contiene l'anagrafica, i valori iniziali `fixed`, i campi in grassetto `boldFields` e il campo `fileLabel` per la parte del nome relativa a ciascun bene, `assets/map.jpg` la planimetria e `js/road.js` il tracciato sovrapposto del Viale. Il catalogo contiene le nuove coordinate delle cappelle, delle grotte, degli archi e delle fontane. Non viene utilizzato un vecchio template PDF.

`js/corrections.js` applica le correzioni definitive, `js/surveys.js` gestisce sopralluoghi e collegamenti, `js/pdf.js` e `js/docx.js` generano i documenti. Le note scritte manualmente restano testi autonomi: eventuali riferimenti da correggere vanno modificati nel relativo campo.

`js/updates.js`, già incluso nel bundle, gestisce la ricerca manuale, l'attesa dell'aggiornamento completo e il ritorno alla pagina precedente. Il service worker restituisce la propria versione su richiesta, così una pagina ancora aperta con il vecchio codice riconosce anche una cache già aggiornata. Non vengono cancellati i dati locali per forzare l'aggiornamento.

I nuovi JSON mantengono lo schema 2 e importano gli schemi 1 e 2. Lo ZIP del sito non contiene JSON o documenti di prova, vecchi template o `node_modules`. Non comprende integrazioni Nextcloud o applicazioni native.
