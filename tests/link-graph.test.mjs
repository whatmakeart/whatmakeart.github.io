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
  const local = localLinkData(data, "a", "A", "video");
  assert.deepEqual(local.nodes.map((node) => node.id), ["a", "b", "c"]);
  assert.deepEqual(local.links, data.links.slice(0, 3));
  local.links[0].source = { id: "a" };
  assert.equal(data.links[0].source, "a");
});

test("local graph retains the current page when it has no connections", () => {
  assert.deepEqual(localLinkData({ nodes: [], links: [] }, "/alone/", "Alone", ""), {
    nodes: [{ id: "/alone/", name: "Alone" }],
    links: []
  });
});

test("non-course local graphs omit course connections in both directions", () => {
  const data = {
    nodes: [
      { id: "/wiki/video/", name: "Video", group: "video" },
      { id: "/wiki/courses/", name: "Courses", group: "courses" },
      { id: "/wiki/courses/lesson/", name: "Lesson", group: "courses" },
      { id: "/wiki/video/courses/", name: "Other", group: "video" }
    ],
    links: [
      { source: "/wiki/video/", target: "/wiki/courses/" },
      { source: "/wiki/courses/lesson/", target: "/wiki/video/" },
      { source: "/wiki/video/courses/", target: "/wiki/video/" }
    ]
  };
  const local = localLinkData(data, "/wiki/video/", "Video", "video");
  assert.deepEqual(local.nodes.map((node) => node.id), ["/wiki/video/", "/wiki/video/courses/"]);
  assert.deepEqual(local.links, [data.links[2]]);
});

test("course local graphs retain course and non-course connections", () => {
  const data = {
    nodes: [
      { id: "/wiki/courses/", name: "Courses", group: "courses" },
      { id: "/wiki/courses/lesson/", name: "Lesson", group: "courses" },
      { id: "/wiki/video/", name: "Video", group: "video" }
    ],
    links: [
      { source: "/wiki/courses/", target: "/wiki/courses/lesson/" },
      { source: "/wiki/video/", target: "/wiki/courses/" }
    ]
  };
  const local = localLinkData(data, "/wiki/courses/", "Courses", "courses");
  assert.deepEqual(local.nodes.map((node) => node.id), data.nodes.map((node) => node.id));
  assert.deepEqual(local.links, data.links);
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
