const imagePath = (folder: "banners" | "editorial" | "logos", filename: string) =>
  `/images/${folder}/${filename}`;

export const images = {
  heroParliament: imagePath("banners", "hero-parliament.webp"),
  bannerInstitutional: imagePath("banners", "banner-institutional.webp"),
  bannerPolitical: imagePath("banners", "banner-political.webp"),
  bannerElectoral: imagePath("banners", "banner-electoral.webp"),
  aboutIndiaGate: imagePath("editorial", "about-india-gate.webp"),
  vidhanaSoudha: imagePath("editorial", "vidhana-soudha.webp"),
  examHall: imagePath("editorial", "exam-hall.webp"),
  ruralConstituency: imagePath("editorial", "rural-constituency.webp"),
  parliament: imagePath("editorial", "parliament-india.jpg"),
  supremeCourt: imagePath("editorial", "supreme-court-india.jpg"),
  industrialCorridor: imagePath("editorial", "industrial-corridor.jpg"),
  evmVoting: imagePath("editorial", "evm-voting.jpg"),
  votersQueue: imagePath("editorial", "voters-queue.jpg"),
  countingCentre: imagePath("editorial", "counting-centre.webp"),
  sugarcaneBelt: imagePath("editorial", "sugarcane-belt.webp"),
  mumbai: imagePath("editorial", "mumbai-mantralaya.webp"),
} as const;

/**
 * Original OPINEO INDIA logo artwork. Theme variants recolour only the non-white/non-ink
 * accent components (gold -> pillar colour); geometry, wordmark and spacing are untouched.
 */
export const logos = {
  lockupInk: imagePath("logos", "logo-lockup-ink-gold.png"),
  lockupWhite: imagePath("logos", "logo-lockup-white-gold.png"),
  stacked: {
    ink: {
      master: imagePath("logos", "logo-stacked-ink-gold.png"),
      institutional: imagePath("logos", "logo-stacked-ink-orange.png"),
      political: imagePath("logos", "logo-stacked-ink-red.png"),
      electoral: imagePath("logos", "logo-stacked-ink-blue.png"),
    },
    white: {
      master: imagePath("logos", "logo-stacked-white-gold.png"),
      institutional: imagePath("logos", "logo-stacked-white-orange.png"),
      political: imagePath("logos", "logo-stacked-white-red.png"),
      electoral: imagePath("logos", "logo-stacked-white-blue.png"),
    },
  },
} as const;
