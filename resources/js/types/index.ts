export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavItem {
    title: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
    onClick?: boolean;
    badge?: string;
}

export interface SharedData {
    auth?: {
        user?: any;
    };
    sidebarOpen?: boolean;
    [key: string]: any;
}