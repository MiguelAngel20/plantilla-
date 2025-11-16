import { type BreadcrumbItem } from '@/types';
import { cn } from '@/lib/utils';

interface AppContentProps {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
    title?: string;
    fullWidth?: boolean;
}

export function AppContent({ children, breadcrumbs = [], title, fullWidth = false }: AppContentProps) {
    return (
        <main className="flex-1 overflow-y-auto bg-white px-8 py-10 transition-colors duration-300 dark:bg-slate-950">
            <div className={cn('flex w-full flex-col gap-6', fullWidth ? '' : 'mx-auto max-w-7xl')}>
                <div className="flex flex-col gap-2">
                    {title && <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">{title}</h1>}
                    {breadcrumbs.length > 0 && (
                        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                            {breadcrumbs.map((item, index) => (
                                <span key={item.href} className="inline-flex items-center gap-2">
                                    <span>{item.title}</span>
                                    {index < breadcrumbs.length - 1 && (
                                        <span className="text-slate-300 dark:text-slate-600">/</span>
                                    )}
                                </span>
                            ))}
                        </nav>
                    )}
                </div>

                <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg shadow-slate-900/5 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30">
                    {children}
                </section>
            </div>
        </main>
    );
}