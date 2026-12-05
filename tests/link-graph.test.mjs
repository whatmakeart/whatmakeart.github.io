import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, copyFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { localLinkData } from "../assets/js/local-link-data.mjs";

test("local graph includes both directions but not neighboring pages' other links", () => {
  const data = {
    nodes: ["a", "b", "c", "d"].map((id) => ({ id, name: id })),
    links: [
      { source: "a", target: "b" },
      { source: "c", target: "a" },
      { source: "a", target: "c" },
      { source: "b", target: "d" }
    ]
  };
  const local = localLinkData(data, "a", "A");
  assert.deepEqual(local.nodes.map((node) => node.id), ["a", "b", "c"]);
  assert.deepEqual(local.links, data.links.slice(0, 3));
  local.links[0].source = { id: "a" };
  assert.equal(data.links[0].source, "a");
});

test("local graph retains the current page when it has no connections", () => {
  assert.deepEqual(localLinkData({ nodes: [], links: [] }, "/alone/", "Alone"), {
    nodes: [{ id: "/alone/", name: "Alone" }],
    links: []
  });
});

test("Hugo graph includes unique internal links and connected pages", () => {
  const dir = mkdtempSync(join(tmpdir(), "hugo-link-graph-"));
  try {
    mkdirSync(join(dir, "layouts"), { recursive: true });
    mkdirSync(join(dir, "content", "topic"), { recursive: true });
    copyFileSync(resolve("layouts/index.linkgraph.json"), join(dir, "layouts", "index.linkgraph.json"));
    writeFileSync(join(dir, "hugo.toml"), `
baseURL = "https://example.com/wiki/"
[outputFormats.LinkGraph]
mediaType = "application/json"
baseName = "linkgraph"
isPlainText = true
notAlternative = true
[outputs]
home = ["LinkGraph"]
`);
    writeFileSync(join(dir, "content", "one.md"), `---
title: One
---
[Two](/wiki/two/#heading)
[Two again](/wiki/two/?query=1)
[Section](https://example.com/wiki/topic/)
[Self](/wiki/one/)
[Missing](/wiki/missing/)
[External](https://elsewhere.example/wiki/two/)
`);
    writeFileSync(join(dir, "content", "two.md"), "---\ntitle: Two\n---\n");
    writeFileSync(join(dir, "content", "isolated.md"), "---\ntitle: Isolated\n---\n");
    writeFileSync(join(dir, "content", "topic", "_index.md"), "---\ntitle: Topic\n---\n");
    execFileSync("hugo", ["--source", dir, "--quiet"]);
    const graph = JSON.parse(readFileSync(join(dir, "public", "linkgraph.json"), "utf8"));
    assert.deepEqual(
      graph.nodes.map((node) => node.id).sort(),
      ["/wiki/one/", "/wiki/topic/", "/wiki/two/"],
      JSON.stringify(graph)
    );
    assert.deepEqual(
      graph.links.map(({ source, target }) => [source, target]).sort(),
      [["/wiki/one/", "/wiki/topic/"], ["/wiki/one/", "/wiki/two/"]]
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
