import { useMemo, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { type NavItem } from '@/types';
import AppLogo from './app-logo';
import {
    ChevronDown,
    ChevronUp,
    LayoutGrid,
    LogOut,
    Settings,
    ShoppingCart,
    TrendingUp,
    Users,
} from 'lucide-react';

interface AppSidebarProps {
    collapsed?: boolean;
}

const navItems: NavItem[] = [
    { title: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
    { title: 'Compras', href: '/compras', icon: ShoppingCart },
    { title: 'Ventas', href: '/sales', icon: TrendingUp },
    { title: 'Clientes', href: '/clients', icon: Users },
];

const user = {
    name: 'Miguel Ángel',
    role: 'Administrador',
};

export function AppSidebar({ collapsed = false }: AppSidebarProps) {
    const { url } = usePage();
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    const tooltipDelay = useMemo(() => (collapsed ? 100 : 0), [collapsed]);

    return (
        <aside
            className={cn(
                'fixed inset-y-0 left-0 z-40 flex flex-col border-r transition-all duration-300',
                collapsed ? 'w-20 items-center' : 'w-72',
                'border-slate-200 bg-white text-slate-900 shadow-[0_10px_30px_rgba(15,23,42,0.08)]',
                'dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]'
            )}
        >
            <AppLogo collapsed={collapsed} />

            <nav className={cn('flex-1 space-y-2 py-6 text-sm', collapsed ? 'px-2' : 'px-5')}>
                <TooltipProvider delayDuration={tooltipDelay}>
                    {navItems.map((item) => {
                        const isActive = url.startsWith(item.href);
                        const linkClasses = cn(
                            'group relative flex items-center rounded-2xl px-4 py-2.5 text-sm font-medium transition-all duration-200',
                            collapsed ? 'justify-center' : 'gap-3',
                            isActive
                                ? 'bg-slate-100 text-slate-900 shadow-inner shadow-slate-900/5 dark:bg-slate-900 dark:text-white dark:shadow-black/30'
                                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                        );

                        const link = (
                            <Link key={item.href} href={item.href} className={linkClasses}>
                                <span
                                    className={cn(
                                        'inline-flex h-6 w-7 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors duration-200 group-hover:bg-slate-200 group-hover:text-slate-900 dark:bg-slate-900 dark:text-slate-300 dark:group-hover:bg-slate-800 dark:group-hover:text-white',
                                        isActive && 'bg-slate-900 text-white dark:bg-white/10 dark:text-white'
                                    )}
                                    aria-hidden="true"
                                >
                                    {item.icon && <item.icon className="h-4 w-4" />}
                                </span>
                                <span className={cn('truncate text-sm', collapsed && 'hidden')}>{item.title}</span>
                            </Link>
                        );

                        if (!collapsed) {
                            return link;
                        }

                        return (
                            <Tooltip key={item.href}>
                                <TooltipTrigger asChild>{link}</TooltipTrigger>
                                <TooltipContent side="right" sideOffset={14}>
                                    {item.title}
                                </TooltipContent>
                            </Tooltip>
                        );
                    })}
                </TooltipProvider>
            </nav>

            <div className={cn('px-5 py-5 dark:border-slate-800', collapsed && 'px-0')}>
                <div className={cn('relative', collapsed && 'flex justify-center')}>
                    <button
                        type="button"
                        onClick={() => setUserMenuOpen((prev) => !prev)}
                        className={cn(
                            'flex w-full items-center rounded-2xl px-4 py-3 transition-all duration-200',
                            collapsed ? 'justify-center' : 'gap-3 hover:bg-slate-100 dark:hover:bg-slate-900'
                        )}
                        aria-haspopup="true"
                        aria-expanded={userMenuOpen}
                    >
                            <Avatar className="border border-slate-200 dark:border-slate-800">
                                <AvatarFallback className="bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-100">
                                    MA
                                </AvatarFallback>
                        </Avatar>

                        <div className={cn('flex flex-1 flex-col text-left', collapsed && 'hidden')}>
                            <span className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">{user.role}</span>
                        </div>

                        {!collapsed && (
                            <span className="text-slate-500 transition-transform duration-200">
                                {userMenuOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                            </span>
                        )}
                    </button>

                    {userMenuOpen && (
                        <div
                            className={cn(
                                'absolute bottom-16 w-56 rounded-2xl border border-slate-200 bg-white p-3 text-sm shadow-xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40',
                                collapsed ? 'left-20' : 'left-0'
                            )}
                        >
                            <Button
                                variant="ghost"
                                className="w-full justify-start gap-3 rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                            >
                                <Settings className="h-4 w-4" />
                                Configuración
                            </Button>
                            <Button
                                variant="ghost"
                                className="mt-1 w-full justify-start gap-3 rounded-xl px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
                            >
                                <LogOut className="h-4 w-4" />
                                Cerrar sesión
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
}
