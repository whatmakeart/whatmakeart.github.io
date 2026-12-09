import ForceGraph from "force-graph";
import { localLinkData } from "./local-link-data.mjs";

const graphRequests = new Map();
const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

function fetchGraph(url) {
  if (!graphRequests.has(url)) {
    graphRequests.set(url, fetch(url).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }));
  }
  return graphRequests.get(url);
}

function resizeGraph(graph, canvas) {
  const resize = () => graph.width(canvas.clientWidth).height(canvas.clientHeight);
  new ResizeObserver(resize).observe(canvas);
  resize();
}

function renderGlobalGraph(container, data) {
  const canvas = container.querySelector(".link-graph__canvas");
  const status = container.querySelector(".link-graph__status");
  const search = container.querySelector("#link-graph-search");
  const results = container.querySelector(".link-graph__results");
  if (!data.nodes.length) {
    status.textContent = "No connected pages were found.";
    return;
  }

  const graph = new ForceGraph(canvas)
    .graphData({
      nodes: data.nodes.map((node) => ({ ...node })),
      links: data.links.map((link) => ({ ...link }))
    })
    .nodeId("id")
    .nodeLabel((node) => escapeHtml(node.name))
    .nodeAutoColorBy("group")
    .nodeRelSize(4)
    .linkColor(() => "rgba(190, 210, 230, 0.25)")
    .cooldownTicks(150)
    .onNodeClick((node) => { window.location.href = node.id; });

  resizeGraph(graph, canvas);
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
}

function renderLocalGraph(container, data) {
  const canvas = container.querySelector(".local-link-graph__canvas");
  const status = container.querySelector(".local-link-graph__status");
  const pageId = container.dataset.pageId;
  const local = localLinkData(data, pageId, container.dataset.pageTitle, container.dataset.pageSection);
  const nodesById = new Map(local.nodes.map((node) => [node.id, node]));
  const incoming = local.links.filter((link) => link.target === pageId);
  const outgoing = local.links.filter((link) => link.source === pageId);

  function populateList(selector, links, endpoint) {
    const list = container.querySelector(selector);
    if (!links.length) {
      const item = document.createElement("li");
      item.textContent = "None";
      list.append(item);
      return;
    }
    links.forEach((edge) => {
      const node = nodesById.get(edge[endpoint]);
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = node.id;
      link.textContent = node.name;
      item.append(link);
      list.append(item);
    });
  }

  populateList(".local-link-graph__incoming", incoming, "source");
  populateList(".local-link-graph__outgoing", outgoing, "target");
  container.querySelector(".local-link-graph__links").hidden = false;
  status.textContent = `${incoming.length} incoming, ${outgoing.length} outgoing links.`;

  const graph = new ForceGraph(canvas)
    .graphData(local)
    .nodeId("id")
    .nodeLabel((node) => escapeHtml(node.name))
    .nodeColor((node) => node.id === pageId ? "#f8c451" : "#8bc9ef")
    .nodeVal((node) => node.id === pageId ? 3 : 1)
    .nodeCanvasObjectMode(() => "after")
    .nodeCanvasObject((node, context, globalScale) => {
      const radius = Math.sqrt(node.id === pageId ? 3 : 1) * 4;
      context.save();
      context.font = `${10 / globalScale}px sans-serif`;
      context.fillStyle = "#fff";
      context.textAlign = "center";
      context.textBaseline = "top";
      context.fillText(node.name, node.x, node.y + radius + 2 / globalScale);
      context.restore();
    })
    .linkColor(() => "rgba(190, 210, 230, 0.6)")
    .linkDirectionalArrowLength(5)
    .linkDirectionalArrowRelPos(0.85)
    .cooldownTicks(100)
    .onNodeClick((node) => {
      if (node.id !== pageId) window.location.href = node.id;
    })
    .onEngineStop(() => {
      if (local.links.length) graph.zoomToFit(300, 20);
    });
  resizeGraph(graph, canvas);
}

document.querySelectorAll(".link-graph, .local-link-graph").forEach((container) => {
  const isLocal = container.classList.contains("local-link-graph");
  const status = container.querySelector(isLocal ? ".local-link-graph__status" : ".link-graph__status");
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    fetchGraph(container.dataset.graphUrl)
      .then((data) => isLocal ? renderLocalGraph(container, data) : renderGlobalGraph(container, data))
      .catch((error) => {
        console.error("Could not load the page graph:", error);
        status.textContent = "The page graph could not be loaded. Please try reloading the page.";
      });
  }, { rootMargin: "200px" });
  observer.observe(container);
});
