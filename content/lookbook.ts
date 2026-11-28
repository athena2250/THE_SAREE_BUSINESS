// Replace the two WebP files for a photograph together, or point its stem at a new pair.
// The hero has a dedicated portrait crop for small screens.
function portrait(stem: string, alt: string, width = 1024, height = 1536, smallWidth = 640) {
  return { stem, alt, width, height, smallWidth, caption: "Design study" };
}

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
  eveningLoom: {
    stem: "evening-loom", width: 1536, height: 864, smallWidth: 800,
    alt: "A wooden shuttle with copper thread rests on ink-blue warp stretched across a loom.",
    caption: "Design study",
  },
  bridalLoom: {
    stem: "bridal-loom", width: 1536, height: 864, smallWidth: 800,
    alt: "Ivory warp meets a pomegranate-red border beneath the reed of a wooden loom.",
    caption: "Design study",
  },
  eveningCotton: {
    stem: "evening-mangalagiri", width: 1024, height: 1536, smallWidth: 640,
    alt: "Full-length portrait of a deep peacock-teal cotton saree with a slim gold border in evening light.",
    caption: "Design study",
  },
  eveningSilk: {
    stem: "evening-kanchipuram", width: 1024, height: 1536, smallWidth: 640,
    alt: "A plum silk saree with small gold motifs, a broad marigold border and a striped pallu.",
    caption: "Design study",
  },
  bridalCotton: {
    stem: "bridal-mangalagiri", width: 1024, height: 1536, smallWidth: 640,
    alt: "A bride in a plain turmeric cotton saree with a fine garnet-and-gold edge, standing in a sunlit courtyard.",
    caption: "Design study",
  },
  bridalSilk: {
    stem: "bridal-kanchipuram", width: 1024, height: 1536, smallWidth: 640,
    alt: "A bride in jewel-green silk with a deep crimson and antique-gold pallu, shown from head to hem.",
    caption: "Design study",
  },
  eveningPoster: portrait("evening-poster", "Seated in ink-blue silk, the model turns to her right as a copper-edged pallu trails across the floor."),
  bridalPoster: portrait("bridal-poster", "A bride turns in ivory silk with a pomegranate border, her hands gathering the pallu.", 1024, 2678, 640),
  eveningRoom: portrait("evening-poster-room", "", 1536, 864, 800),
  bridalRoom: portrait("bridal-poster-room", "", 1536, 864, 800),
  eveningOriginalSide: portrait("evening-original-side", "The ink-blue original in profile, with a fine copper line at the waist."),
  eveningOriginalBack: portrait("evening-original-back", "The back of the ink-blue drape, with its copper selvedge falling from the shoulder."),
  eveningCottonSide: portrait("evening-mangalagiri-side", "A side profile of the peacock-teal saree and its slim gold border."),
  eveningCottonBack: portrait("evening-mangalagiri-back", "The gold-edged teal pallu viewed from behind."),
  eveningCottonDetail: portrait("evening-mangalagiri-detail", "A fine zari edge runs diagonally through deep teal cotton folds."),
  eveningSilkSide: portrait("evening-kanchipuram-side", "A left-facing profile in plum silk, edged in marigold zari."),
  eveningSilkBack: portrait("evening-kanchipuram-back", "The striped marigold pallu falls over the back of the plum saree."),
  eveningSilkDetail: portrait("evening-kanchipuram-detail", "Small gold motifs in plum silk meet the bold stripes of the pallu."),
  bridalOriginalSide: portrait("bridal-original-side", "The ivory original in profile, its red border following the arm."),
  bridalOriginalBack: portrait("bridal-original-back", "A jasmine bun above the red-bordered ivory pallu viewed from behind."),
  bridalCottonSide: portrait("bridal-mangalagiri-side", "A bride in turmeric cotton seen from the side in the courtyard."),
  bridalCottonBack: portrait("bridal-mangalagiri-back", "The garnet and gold border crosses the back of the turmeric saree."),
  bridalCottonDetail: portrait("bridal-mangalagiri-detail", "The garnet and gold edge against folds of turmeric cotton."),
  bridalSilkSide: portrait("bridal-kanchipuram-side", "A side view of jewel-green silk and a crimson and gold pallu."),
  bridalSilkBack: portrait("bridal-kanchipuram-back", "The crimson brocade pallu shown from behind beneath a jasmine bun."),
  bridalSilkDetail: portrait("bridal-kanchipuram-detail", "Gold lattice on green silk beside a crimson zari border."),
};
export type PhotoKey = keyof typeof photos;

export const collections = {
  evening: {
    name: "Evening", url: "/collections/evening", photo: "standing",
    cardCopy: "Ink blue, with copper inside the pleats.",
    poster: "eveningPoster", room: "eveningRoom",
    loom: "eveningLoom", textile: "weave", textileLabel: "Inside the copper fold",
    introduction: "Follow a copper thread through ink-blue silk, then explore three sarees for the evening.",
    studies: [
      { id: "original", type: "Original", title: "Copper in the pleats", views: ["standing", "eveningOriginalSide", "eveningOriginalBack", "step"],
        copy: "At rest, the front pleats fall in an unbroken column of ink blue. One step opens a flash of copper between them.",
        colours: ["Ink blue", "Copper"], swatches: ["#202338", "#ac673d"] },
      { id: "mangalagiri", type: "Mangalagiri", title: "Peacock cotton", views: ["eveningCotton", "eveningCottonSide", "eveningCottonBack", "eveningCottonDetail"],
        copy: "A Mangalagiri-inspired study in fine cotton. The open teal field gives the eye room to follow a narrow zari border from the shoulder to the hem.",
        colours: ["Peacock teal", "Old gold"], swatches: ["#155054", "#ad8e55"] },
      { id: "kanchipuram", type: "Kanchipuram", title: "Plum at dusk", views: ["eveningSilk", "eveningSilkSide", "eveningSilkBack", "eveningSilkDetail"],
        copy: "This study draws on the contrast between body and border in Kanchipuram silk. Small gold motifs punctuate the plum field. The marigold pallu falls in broad stripes.",
        colours: ["Plum", "Marigold"], swatches: ["#57263a", "#bb7b29"] },
    ],
    action: "Notify me about Evening",
  },
  bridal: {
    name: "Telugu Bridal", url: "/collections/telugu-bridal", photo: "hand",
    cardCopy: "Ivory silk edged in pomegranate red.",
    poster: "bridalPoster", room: "bridalRoom",
    loom: "bridalLoom", textile: "hand", textileLabel: "The border in her hand",
    introduction: "Follow a red border from loom to hand, then explore three sarees for a morning ceremony.",
    studies: [
      { id: "original", type: "Original", title: "Ivory for the vows", views: ["bridal", "bridalOriginalSide", "bridalOriginalBack", "hand"],
        copy: "For a family that chooses ivory and red for the tying of the mangalsutram, a fine gold line follows the pomegranate border into the bride’s hand.",
        colours: ["Warm ivory", "Pomegranate"], swatches: ["#e4d2ad", "#943137"] },
      { id: "mangalagiri", type: "Mangalagiri", title: "Turmeric morning", views: ["bridalCotton", "bridalCottonSide", "bridalCottonBack", "bridalCottonDetail"],
        copy: "Morning light brings out the grain of a plain turmeric cotton body. In this Mangalagiri-inspired study, a slim garnet-and-gold edge outlines each turn of the drape.",
        colours: ["Turmeric", "Garnet"], swatches: ["#ce8f25", "#792e3b"] },
      { id: "kanchipuram", type: "Kanchipuram", title: "Green and crimson", views: ["bridalSilk", "bridalSilkSide", "bridalSilkBack", "bridalSilkDetail"],
        copy: "A crimson pallu crosses a jewel-green silk body. This Kanchipuram-inspired study plays with the scale of the zari, from a fine gold lattice to a broad ceremonial border.",
        colours: ["Jewel green", "Crimson"], swatches: ["#284e3e", "#902c3b"] },
    ],
    action: "Enquire about Bridal",
  },
} as const;
export type Collection = keyof typeof collections;
