import heroParliament from "@/assets/hero-parliament.webp";
import bannerInstitutional from "@/assets/banner-institutional.webp";
import bannerPolitical from "@/assets/banner-political.webp";
import bannerElectoral from "@/assets/banner-electoral.webp";
import aboutIndiaGate from "@/assets/about-india-gate.webp";
import vidhanaSoudha from "@/assets/vidhana-soudha.webp";
import examHall from "@/assets/exam-hall.webp";
import ruralConstituency from "@/assets/rural-constituency.webp";
import parliament from "@/assets/parliament-india.jpg";
import supremeCourt from "@/assets/supreme-court-india.jpg";
import industrialCorridor from "@/assets/industrial-corridor.jpg";
import evmVoting from "@/assets/evm-voting.jpg";
import votersQueue from "@/assets/voters-queue.jpg";
import countingCentre from "@/assets/counting-centre.webp";
import sugarcaneBelt from "@/assets/sugarcane-belt.webp";
import mumbai from "@/assets/mumbai-mantralaya.webp";

import lockupInk from "@/assets/logo-lockup-ink-gold.png";
import lockupWhite from "@/assets/logo-lockup-white-gold.png";
import stackedInkGold from "@/assets/logo-stacked-ink-gold.png";
import stackedInkOrange from "@/assets/logo-stacked-ink-orange.png";
import stackedInkRed from "@/assets/logo-stacked-ink-red.png";
import stackedInkBlue from "@/assets/logo-stacked-ink-blue.png";
import stackedWhiteGold from "@/assets/logo-stacked-white-gold.png";
import stackedWhiteOrange from "@/assets/logo-stacked-white-orange.png";
import stackedWhiteRed from "@/assets/logo-stacked-white-red.png";
import stackedWhiteBlue from "@/assets/logo-stacked-white-blue.png";

export const images = {
  heroParliament,
  bannerInstitutional,
  bannerPolitical,
  bannerElectoral,
  aboutIndiaGate,
  vidhanaSoudha,
  examHall,
  ruralConstituency,
  parliament,
  supremeCourt,
  industrialCorridor,
  evmVoting,
  votersQueue,
  countingCentre,
  sugarcaneBelt,
  mumbai,
} as const;

/**
 * Original OPINEO INDIA logo artwork. Theme variants recolour only the non-white/non-ink
 * accent components (gold -> pillar colour); geometry, wordmark and spacing are untouched.
 */
export const logos = {
  lockupInk,
  lockupWhite,
  stacked: {
    ink: {
      master: stackedInkGold,
      institutional: stackedInkOrange,
      political: stackedInkRed,
      electoral: stackedInkBlue,
    },
    white: {
      master: stackedWhiteGold,
      institutional: stackedWhiteOrange,
      political: stackedWhiteRed,
      electoral: stackedWhiteBlue,
    },
  },
} as const;
