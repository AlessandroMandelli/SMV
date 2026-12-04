export const PHOTO_STAGES = Object.freeze([
  { key: "before", title: "Prima dell'intervento" },
  { key: "during", title: "Durante l'intervento" },
  { key: "after", title: "Dopo l'intervento" },
]);
export const photoStage = photo => PHOTO_STAGES.some(stage => stage.key === photo?.stage) ? photo.stage : "before";
export const photoTitle = stage => "ATLANTE FOTOGRAFICO - " + stage.title;
export const photoGroups = photos => PHOTO_STAGES.map(stage => ({
  ...stage, photos: photos.filter(photo => photoStage(photo) === stage.key),
})).filter(stage => stage.photos.length);
