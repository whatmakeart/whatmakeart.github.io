import ForceGraph from "force-graph";

const container = document.querySelector(".link-graph");

if (container) {
  const canvas = container.querySelector(".link-graph__canvas");
  const status = container.querySelector(".link-graph__status");
  const search = container.querySelector("#link-graph-search");
  const results = container.querySelector(".link-graph__results");

  async function loadGraph() {
    try {
      const response = await fetch(container.dataset.graphUrl);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!data.nodes.length) {
        status.textContent = "No connected pages were found.";
        return;
      }

      const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      })[character]);
      const graph = new ForceGraph(canvas)
        .graphData(data)
        .nodeId("id")
        .nodeLabel((node) => escapeHtml(node.name))
        .nodeAutoColorBy("group")
        .nodeRelSize(4)
        .linkColor(() => "rgba(190, 210, 230, 0.25)")
        .cooldownTicks(150)
        .onNodeClick((node) => { window.location.href = node.id; });

      const resize = () => graph.width(canvas.clientWidth).height(canvas.clientHeight);
      new ResizeObserver(resize).observe(canvas);
      resize();

      search.disabled = false;
      search.addEventListener("input", () => {
        const query = search.value.trim().toLocaleLowerCase();
        results.replaceChildren();
        if (!query) return;
        const matches = data.nodes.filter((node) => node.name.toLocaleLowerCase().includes(query));
        matches.slice(0, 30).forEach((node) => {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.href = node.id;
          link.textContent = node.name;
          item.append(link);
          results.append(item);
        });
        if (!matches.length) {
          const item = document.createElement("li");
          item.textContent = "No matching connected pages.";
          results.append(item);
        } else if (matches.length > 30) {
          const item = document.createElement("li");
          item.textContent = `Showing 30 of ${matches.length} matches. Refine your search to see more.`;
          results.append(item);
        }
      });
      status.textContent = `${data.nodes.length} connected pages, ${data.links.length} links.`;
    } catch (error) {
      console.error("Could not load the page graph:", error);
      status.textContent = "The page graph could not be loaded. Please try reloading the page.";
    }
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      observer.disconnect();
      loadGraph();
    }
  }, { rootMargin: "200px" });
  observer.observe(container);
}
