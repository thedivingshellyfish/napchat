// Unit tests for the Markdown safety – run: node --test tests/unit/
import { test } from "node:test";
import assert from "node:assert/strict";
import { renderInline } from "../../js/markdown/renderInline.js";
import { safeUrl } from "../../js/markdown/safeUrl.js";
import { escapeHtml } from "../../js/markdown/escapeHtml.js";

test("safeUrl lets only safe addresses through", () => {
  for (const ok of ["https://jff.de", "http://localhost:8000",
    "mailto:a@b.de", "#/page/local", "docs/x.md"]) {
    assert.equal(safeUrl(ok), ok);
  }
  for (const bad of ["javascript:alert(1)", " JavaScript:alert(1)",
    "data:text/html,<b>", "vbscript:x"]) {
    assert.equal(safeUrl(bad), "#", bad);
  }
});

test("escapeHtml escapes the HTML signs", () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`),
    "&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;");
});

test("renderInline formats, but never lets HTML through", () => {
  assert.match(renderInline("**bold** and *it*"),
    /<strong>bold<\/strong> and <em>it<\/em>/);
  assert.match(renderInline("`<b>`"), /<code>&lt;b&gt;<\/code>/);
  const html = renderInline('<img src=x onerror="alert(1)">');
  assert.doesNotMatch(html, /<img/);
});

test("renderInline makes javascript links harmless", () => {
  const html = renderInline("[click](javascript:alert(1))");
  assert.doesNotMatch(html, /javascript:/i);
});

test("renderInline keeps an escaped star as a star", () => {
  assert.equal(renderInline("\\*not italic\\*").includes("<em>"), false);
});
