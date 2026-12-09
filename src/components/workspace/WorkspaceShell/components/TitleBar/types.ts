import type { Lang } from '@/types/workspace';

export interface TitleBarProps {
  lang: Lang;
  sidebarOpen: boolean;
  mobileDrawerOpen: boolean;
  onToggleSidebar: () => void;
  onOpenMobileDrawer: () => void;
  onOpenPalette: () => void;
  onSelectLang: (lang: Lang) => void;
  onDownloadCv: () => void;
}
