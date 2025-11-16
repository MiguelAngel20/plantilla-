export function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
            {children}
        </div>
    );
}