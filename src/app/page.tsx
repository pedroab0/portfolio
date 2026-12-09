import { WorkspaceShell } from '@/components/workspace/WorkspaceShell';
import { getWorkspaceCatalog } from '@/lib/workspace';

export const revalidate = 86400;

export default async function HomePage() {
  const catalog = await getWorkspaceCatalog();
  return <WorkspaceShell catalog={catalog} />;
}
