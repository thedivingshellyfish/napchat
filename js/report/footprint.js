/**
 * Published estimates for ONE answer of a large AI service, as a
 * range from low to high. They differ a lot, because each study
 * counts different things. Shown with sources (open and honest, as
 * in jellyqda). Last checked: December 2026.
 *
 * Water in millilitres, energy in watt-hours.
 */
export const FOOTPRINT = {
  water: { low: 0.26, high: 45 },
  energy: { low: 0.24, high: 2.9 },
  /** For comparisons in plain language. */
  sip: 20,          // ml in one sip of water
  glass: 200,       // ml in one glass
  ledWatts: 10,     // a normal LED lamp
  phoneWh: 15,      // charging a phone once, about
  sources: [
    { id: "google", url: "https://arxiv.org/abs/2508.15734" },
    { id: "mistral", url: "https://mistral.ai/news/" +
      "our-contribution-to-a-global-environmental-standard-for-ai" },
    { id: "li", url: "https://arxiv.org/abs/2304.03271" },
    { id: "epri", url: "https://esca.epri.com/products/3002028905/" },
    { id: "epoch", url: "https://epoch.ai/gradient-updates/" +
      "how-much-energy-does-chatgpt-use" },
  ],
};
