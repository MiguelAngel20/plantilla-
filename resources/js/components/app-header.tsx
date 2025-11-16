import { useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppearance } from '@/hooks/use-appearance';
import { type BreadcrumbItem } from '@/types';
import {
    BellDot,
    MoonStar,
    PanelLeftClose,
    PanelLeftOpen,
    SunMedium,
} from 'lucide-react';

interface AppHeaderProps {
    breadcrumbs?: BreadcrumbItem[];
    sidebarCollapsed?: boolean;
    onToggleSidebar?: () => void;
}

export function AppHeader({ breadcrumbs = [], sidebarCollapsed = false, onToggleSidebar }: AppHeaderProps) {
    const { appearance, updateAppearance } = useAppearance();

    const isDark = useMemo(() => appearance === 'dark', [appearance]);

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/70 bg-white/90 px-6 backdrop-blur dark:border-slate-800/70 dark:bg-slate-900/80">
            <div className="flex items-center gap-4">
                {onToggleSidebar && (
                    <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={onToggleSidebar}
                        className="border-slate-200/80 bg-white/70 text-slate-600 shadow-sm transition-colors hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                        aria-label={sidebarCollapsed ? 'Expandir menú lateral' : 'Contraer menú lateral'}
                    >
                        {sidebarCollapsed ? (
                            <PanelLeftOpen className="h-5 w-5" aria-hidden="true" />
                        ) : (
                            <PanelLeftClose className="h-5 w-5" aria-hidden="true" />
                        )}
                    </Button>
                )}

            </div>

            <div className="flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    className="text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    aria-label="Notificaciones"
                >
                    <BellDot className="h-5 w-5" aria-hidden="true" />
                </Button>

                <Button
                    variant="outline"
                    size="icon"
                    className="border-slate-200/80 bg-white/70 text-slate-600 shadow-sm transition-colors hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
                    aria-label="Cambiar tema"
                    onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
                >
                    {isDark ? (
                        <SunMedium className="h-5 w-5" aria-hidden="true" />
                    ) : (
                        <MoonStar className="h-5 w-5" aria-hidden="true" />
                    )}
                </Button>
            </div>
        </header>
    );
}
