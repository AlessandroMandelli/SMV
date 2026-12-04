/** Uniforma i soli marcatori di elenco; conserva date, numeri e trattini interni. */
export const documentText = value => String(value ?? "").normalize("NFC")
  .replace(/\r\n?/g, "\n")
  .replace(/^([ \t]*)-[ \t]+(?=\S)/gm, "$1- ")
  .replace(/^([ \t]*)-[ \t]*(?=[^\d\s-])/gm, "$1- ");
