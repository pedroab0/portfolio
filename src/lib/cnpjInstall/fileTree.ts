interface TreeNode {
  children: Map<string, TreeNode>;
}

function insertPath(root: TreeNode, path: string) {
  let node = root;
  for (const segment of path.split('/')) {
    const next = node.children.get(segment) ?? { children: new Map() };
    node.children.set(segment, next);
    node = next;
  }
}

function renderChildren(node: TreeNode, prefix: string, lines: string[]) {
  const entries = [...node.children.entries()].sort(([a, an], [b, bn]) => {
    const aDir = an.children.size > 0;
    const bDir = bn.children.size > 0;
    return aDir === bDir ? a.localeCompare(b) : aDir ? -1 : 1;
  });
  entries.forEach(([name, child], index) => {
    const isLast = index === entries.length - 1;
    const isDir = child.children.size > 0;
    lines.push(`${prefix}${isLast ? '└── ' : '├── '}${name}${isDir ? '/' : ''}`);
    renderChildren(child, `${prefix}${isLast ? '    ' : '│   '}`, lines);
  });
}

/** Renders flat relative paths as an ASCII tree rooted at `rootLabel` (directories first). */
export function renderFileTree(rootLabel: string, paths: readonly string[]): string[] {
  const root: TreeNode = { children: new Map() };
  paths.forEach((path) => insertPath(root, path));
  const lines = [`${rootLabel.replace(/\/+$/, '')}/`];
  renderChildren(root, '', lines);
  return lines;
}
