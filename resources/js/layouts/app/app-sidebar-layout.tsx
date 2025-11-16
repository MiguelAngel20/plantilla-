import { useMemo, useState } from 'react';
import { AppContent } from '@/components/app-content';
import { AppFooter } from '@/components/app-footer';
import { AppHeader } from '@/components/app-header';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';

interface AppSidebarLayoutProps {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    title?: string;
    fullWidth?: boolean;
}

export default function AppSidebarLayout({ children, breadcrumbs = [], title, fullWidth = false }: AppSidebarLayoutProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const pageTitle = useMemo(() => title ?? breadcrumbs[breadcrumbs.length - 1]?.title ?? 'Panel principal', [breadcrumbs, title]);

    return (
        <AppShell>
            <AppSidebar collapsed={sidebarCollapsed} />

            <div className={cn('flex min-h-screen flex-col transition-all duration-300', sidebarCollapsed ? 'ml-20' : 'ml-72')}>
                <AppHeader sidebarCollapsed={sidebarCollapsed} onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)} />

                <div className="flex-1">
                    <AppContent breadcrumbs={breadcrumbs} title={pageTitle} fullWidth={fullWidth}>
                        {children}
                    </AppContent>
                </div>

                <AppFooter />
            </div>
        </AppShell>
    );
}
