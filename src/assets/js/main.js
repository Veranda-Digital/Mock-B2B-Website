import { initReveal } from "./reveal.js";
import { initHeader } from "./header.js";
import { initSectionNav } from "./section-nav.js";
import { initHeroVideo } from "./hero-video.js";
import { initHeroFit } from "./hero-fit.js";
import { initBoardStack } from "./board-stack.js";
import { initCounters } from "./counters.js";
import { initPartnerScale } from "./partner-scale.js";
import { initEvalForm } from "./eval-form.js";
import { initNewsFilter } from "./news-filter.js";

const header = document.querySelector("[data-site-header]");
if (header) initHeader(header);

const nav = document.querySelector("[data-section-nav]");
if (nav) initSectionNav(nav);

document.querySelectorAll("[data-hero-video]").forEach(initHeroVideo);
document.querySelectorAll(".hero--video").forEach(initHeroFit);
document.querySelectorAll("[data-board-stack]").forEach(initBoardStack);
document.querySelectorAll("[data-partner-scale]").forEach(initPartnerScale);
document.querySelectorAll("[data-eval-form]").forEach(initEvalForm);
document.querySelectorAll("[data-news-filter]").forEach(initNewsFilter);

initCounters();
initReveal();
