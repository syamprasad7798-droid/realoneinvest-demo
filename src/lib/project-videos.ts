/**
 * Project videos from RealOne Invest's YouTube channel (https://www.youtube.com/@RealOneInvest),
 * matched to projects by location (client request, 2026-12-21). Titles are as published on YouTube.
 */
export type ProjectVideo = { id: string; title: string };

const lexington: ProjectVideo[] = [
  { id: "xRlzTEZQdz4", title: "RealOne Plaza Lexington" },
  { id: "FY0gkgxnibs", title: "Big Progress at Lexington! Current Project Update" },
  { id: "dNT_mf_9Hqk", title: "Lexington Frisco: Your Gateway to EB-5 Success!" },
];
const coit380: ProjectVideo[] = [{ id: "017nFzAOY0A", title: "Experience the High-Growth Commercial Development at Coit-380" }];
const stacyAlma: ProjectVideo[] = [
  { id: "FWBbbJ6WEAg", title: "Retail Space Opportunity at Stacy Rd & Alma Dr | McKinney, TX" },
  { id: "MmV7Bw9m76E", title: "STACY RD & ALMA DR | RealOne Invest" },
];
const custerMain: ProjectVideo[] = [
  { id: "09dlcV_9y7w", title: "Premium Restaurant, Retail & Office Spaces | Main & Custer, Frisco TX" },
  { id: "OaSHGiBsWfI", title: "Premium Commercial Spaces in Frisco, TX | Main & Custer" },
];

/** The featured Lexington RealOne Plaza video (home page). */
export const lexingtonFeature = lexington[0];
export const lexingtonVideos = lexington;

/** Videos for an offering or listing slug; empty when the channel has none for that project. */
export function projectVideos(slug: string): ProjectVideo[] {
  if (/^lexington-(phase|park)/.test(slug)) return lexington;
  if (/coit-380|realone-square/.test(slug)) return coit380;
  if (/stacy-alma/.test(slug)) return stacyAlma;
  if (/custer-main/.test(slug)) return custerMain;
  return [];
}
