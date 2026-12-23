import assert from "node:assert/strict";
import fs from "node:fs";
import { cleanArticle, formatPostDate } from "../../src/lib/inner.ts";
assert.equal(formatPostDate("2026-02-18"), "February 18, 2026");
assert.equal(cleanArticle('<h1>Title</h1><img src="/cover"><p>Body</p><h2>Enquiry Form</h2><p>After</p>', "Title", "/cover"), "<p>Body</p><p>After</p>");
for (const file of fs.readdirSync("content/posts")) {
  const p = JSON.parse(fs.readFileSync("content/posts/" + file));
  const text = cleanArticle(p.bodyHtml, p.title, p.image);
  assert.doesNotMatch(text, /3d-flip-book|Load More|Enquiry Form|elementor-widget-theme-post-title/, file);
}
for (const dir of ["offerings", "listings/sale", "listings/lease"])
  for (const file of fs.readdirSync("content/" + dir)) {
    const p = JSON.parse(fs.readFileSync("content/" + dir + "/" + file));
    for (const post of p.relatedPosts ?? []) assert.match(cleanArticle(post.bodyHtml, post.title, null), /Webinar/);
  }
import { illustration } from "../../src/lib/inner.ts";
assert.equal(illustration(49999, true), null);
for (const [amount, series, rate] of [
  [50000, 1, 12],
  [199999, 1, 12],
  [200000, 2, 13],
  [399999, 2, 13],
  [400000, 3, 14],
]) {
  const annual = (amount * rate) / 100;
  for (const quarterly of [true, false])
    assert.deepEqual(illustration(amount, quarterly), { series, annual, total: annual * 5, payment: quarterly ? annual / 4 : annual });
}
