# whatmakeart.github.io

Public repository of website code for [art making tutorials](https://whatmakeart.com/). [Project goal](https://whatmakeart.com/about/) is to share art making knowledge.

See online courses at [https://whatmakeart.com/](https://whatmakeart.com/)

The About page includes a graph of links between published content pages and
sections. Hugo generates `linkgraph.json` from rendered content during the build;
only connected pages are included. Run `npm ci` before building so Hugo can
bundle the graph renderer. The full-site graph appears on the About page.
Run `node --test tests/link-graph.test.mjs` to check graph generation (requires Hugo).
Wiki and course pages and sections also show a local graph of incoming and
outgoing content links beside the table of contents. The same graph data is
fetched when the graph comes into view; links can also be browsed as a list.
Outside the courses section, the local graph excludes connections to course
pages. Course pages and the full-site graph retain those connections.
