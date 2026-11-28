// Replace the two WebP files for a photograph together, or point its stem at a new pair.
// The hero has a dedicated portrait crop for small screens.
export const photos = {
  hero: {
    stem: "hero", width: 1983, height: 793, smallWidth: 730,
    alt: "A woman in ochre-gold silk and a garnet blouse, standing in warm light against an oxblood wall.",
    caption: "Design study",
  },
  standing: {
    stem: "evening-standing", width: 1024, height: 1536, smallWidth: 640,
    alt: "Full-length portrait of an ink-blue evening saree, its front pleats falling closed.",
    caption: "Design study",
  },
  step: {
    stem: "evening-step", width: 1024, height: 1536, smallWidth: 640,
    alt: "A step opens the ink-blue pleats and reveals the copper silk folded inside.",
    caption: "Design study",
  },
  weave: {
    stem: "evening-weave", width: 1536, height: 1024, smallWidth: 640,
    alt: "A close view of the ink-blue weave meeting a copper fold.",
    caption: "Design study",
  },
  bridal: {
    stem: "bridal-standing", width: 1024, height: 1536, smallWidth: 560,
    alt: "A full-length morning portrait of a bride wearing ivory silk with a deep-red border.",
    caption: "Design study",
  },
  hand: {
    stem: "bridal-hand", width: 1536, height: 1024, smallWidth: 600,
    alt: "The bride’s fingers gather an ivory pallu edged in pomegranate red and fine gold stripes.",
    caption: "Design study",
  },
};
export type PhotoKey = keyof typeof photos;

export const collections = {
  evening: {
    name: "Evening", url: "/collections/evening", photo: "standing",
    cardCopy: "Ink blue, with copper inside the pleats.",
    introduction: "An ink-blue saree for the hours after dusk. Its quiet silhouette changes as you walk.",
    first: "standing", second: "step", detailTitle: "Colour in motion",
    detailCopy: "A band of copper sits inside the front pleats. It appears for a moment as the folds open mid-step.",
    action: "Notify me about Evening",
  },
  bridal: {
    name: "Telugu Bridal", url: "/collections/telugu-bridal", photo: "hand",
    cardCopy: "Ivory silk edged in pomegranate red.",
    introduction: "Ivory silk in morning light. A pomegranate border follows the drape from the shoulder to the floor.",
    first: "bridal", second: "hand", detailTitle: "At the bride’s hand",
    detailCopy: "For a family that dresses the bride in ivory and red for the tying of the mangalsutram, a fine gold line traces the pallu as it rests in her hand. We welcome other family colours and customs as the collection develops.",
    action: "Enquire about Bridal",
  },
} as const;
export type Collection = keyof typeof collections;
