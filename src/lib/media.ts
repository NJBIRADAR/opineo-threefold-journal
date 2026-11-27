import heroParliament from "@/assets/hero-parliament.webp.asset.json";
import bannerInstitutional from "@/assets/banner-institutional.webp.asset.json";
import bannerPolitical from "@/assets/banner-political.webp.asset.json";
import bannerElectoral from "@/assets/banner-electoral.webp.asset.json";
import aboutIndiaGate from "@/assets/about-india-gate.webp.asset.json";
import vidhanaSoudha from "@/assets/vidhana-soudha.webp.asset.json";
import examHall from "@/assets/exam-hall.webp.asset.json";
import ruralConstituency from "@/assets/rural-constituency.webp.asset.json";
import parliament from "@/assets/parliament-india.jpg.asset.json";
import supremeCourt from "@/assets/supreme-court-india.jpg.asset.json";
import industrialCorridor from "@/assets/industrial-corridor.jpg.asset.json";
import evmVoting from "@/assets/evm-voting.jpg.asset.json";
import votersQueue from "@/assets/voters-queue.jpg.asset.json";
import countingCentre from "@/assets/counting-centre.webp.asset.json";
import sugarcaneBelt from "@/assets/sugarcane-belt.webp.asset.json";
import mumbai from "@/assets/mumbai-mantralaya.webp.asset.json";
import reportInstitutional from "@/assets/report-institutional.png.asset.json";
import reportPolitical from "@/assets/report-political.png.asset.json";
import reportElectoral from "@/assets/report-electoral.png.asset.json";
import storyInstitutional from "@/assets/story-institutional.png.asset.json";
import storyPolitical from "@/assets/story-political.png.asset.json";
import storyElectoral from "@/assets/story-electoral.png.asset.json";

import lockupInk from "@/assets/logo-lockup-ink-gold.png.asset.json";
import lockupWhite from "@/assets/logo-lockup-white-gold.png.asset.json";
import stackedInkGold from "@/assets/logo-stacked-ink-gold.png.asset.json";
import stackedInkOrange from "@/assets/logo-stacked-ink-orange.png.asset.json";
import stackedInkRed from "@/assets/logo-stacked-ink-red.png.asset.json";
import stackedInkBlue from "@/assets/logo-stacked-ink-blue.png.asset.json";
import stackedWhiteGold from "@/assets/logo-stacked-white-gold.png.asset.json";
import stackedWhiteOrange from "@/assets/logo-stacked-white-orange.png.asset.json";
import stackedWhiteRed from "@/assets/logo-stacked-white-red.png.asset.json";
import stackedWhiteBlue from "@/assets/logo-stacked-white-blue.png.asset.json";

export const images = {
  heroParliament: heroParliament.url,
  bannerInstitutional: bannerInstitutional.url,
  bannerPolitical: bannerPolitical.url,
  bannerElectoral: bannerElectoral.url,
  aboutIndiaGate: aboutIndiaGate.url,
  vidhanaSoudha: vidhanaSoudha.url,
  examHall: examHall.url,
  ruralConstituency: ruralConstituency.url,
  parliament: parliament.url,
  supremeCourt: supremeCourt.url,
  industrialCorridor: industrialCorridor.url,
  evmVoting: evmVoting.url,
  votersQueue: votersQueue.url,
  countingCentre: countingCentre.url,
  sugarcaneBelt: sugarcaneBelt.url,
  mumbai: mumbai.url,
} as const;

/** Owner-supplied report covers and vertical story templates, preserved without alteration. */
export const reportCovers = {
  institutional: reportInstitutional.url,
  political: reportPolitical.url,
  electoral: reportElectoral.url,
} as const;

export const storyTemplates = {
  institutional: storyInstitutional.url,
  political: storyPolitical.url,
  electoral: storyElectoral.url,
} as const;

/**
 * Original OPINEO INDIA logo artwork. Theme variants recolour only the non-white/non-ink
 * accent components (gold -> pillar colour); geometry, wordmark and spacing are untouched.
 */
export const logos = {
  lockupInk: lockupInk.url,
  lockupWhite: lockupWhite.url,
  stacked: {
    ink: {
      master: stackedInkGold.url,
      institutional: stackedInkOrange.url,
      political: stackedInkRed.url,
      electoral: stackedInkBlue.url,
    },
    white: {
      master: stackedWhiteGold.url,
      institutional: stackedWhiteOrange.url,
      political: stackedWhiteRed.url,
      electoral: stackedWhiteBlue.url,
    },
  },
} as const;
