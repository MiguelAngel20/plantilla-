export function AppFooter() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-200 bg-white px-6 py-4 text-sm text-slate-500 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 text-center">
            <p>© {year} Mi App — Todos los derechos reservados.</p>
        </footer>
    );
}

