export function localLinkData(data, pageId, pageTitle, pageSection) {
  const courseIds = new Set(data.nodes.filter((node) => node.group === "courses").map((node) => node.id));
  const links = data.links.filter((link) =>
    (link.source === pageId || link.target === pageId) &&
    (pageSection === "courses" || (!courseIds.has(link.source) && !courseIds.has(link.target)))
  );
  const ids = new Set([pageId]);
  links.forEach(({ source, target }) => {
    ids.add(source);
    ids.add(target);
  });
  const nodes = data.nodes.filter((node) => ids.has(node.id)).map((node) => ({ ...node }));
  if (!nodes.some((node) => node.id === pageId)) {
    nodes.push({ id: pageId, name: pageTitle });
  }
  return { nodes, links: links.map((link) => ({ ...link })) };
}
