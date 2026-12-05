# whatmakeart.github.io

Public repository of website code for [art making tutorials](https://whatmakeart.com/). [Project goal](https://whatmakeart.com/about/) is to share art making knowledge.

See online courses at [https://whatmakeart.com/](https://whatmakeart.com/)

The About page includes a graph of links between published content pages and
sections. Hugo generates `linkgraph.json` from rendered content during the build;
only connected pages are included. Run `npm ci` before building so Hugo can
bundle the graph renderer. The graph data and script load only on the About page.
Run `node --test tests/link-graph.test.mjs` to check graph generation (requires Hugo).
