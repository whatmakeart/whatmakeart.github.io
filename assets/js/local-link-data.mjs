export function localLinkData(data, pageId, pageTitle) {
  const links = data.links.filter((link) => link.source === pageId || link.target === pageId);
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
