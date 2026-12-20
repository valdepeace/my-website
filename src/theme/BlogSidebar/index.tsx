import BlogSidebar from '@theme-original/BlogSidebar';
import type {Props} from '@theme/BlogSidebar';

const seriesPaths = [
  '/blog/2026/12/20/agentic-sdlc-taxonomy',
  '/blog/2026/12/20/agentic-sdlc-projects',
  '/blog/2026/12/20/agentic-sdlc-reference-architecture',
];

export default function BlogSidebarWrapper({sidebar}: Props) {
  if (!sidebar) {
    return <BlogSidebar sidebar={sidebar} />;
  }

  const items = [...sidebar.items];
  // Use the series' existing slots so the other posts keep their positions.
  const seriesIndices = seriesPaths
    .map(path => items.findIndex(item => item.permalink.endsWith(path)))
    .filter(index => index !== -1);
  const slots = [...seriesIndices].sort((a, b) => a - b);
  seriesIndices.forEach((source, index) => {
    items[slots[index]] = sidebar.items[source];
  });

  return <BlogSidebar sidebar={{...sidebar, items}} />;
}
