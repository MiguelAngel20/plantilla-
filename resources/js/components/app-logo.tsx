interface AppLogoProps {
    collapsed?: boolean;
}

export default function AppLogo({ collapsed = false }: AppLogoProps) {
    return (
        <div className="flex h-[64px] items-center justify-center px-6">
            {collapsed ? (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-lg font-semibold text-white">
                    M
                </span>
            ) : (
                <span className="text-2xl font-bold">MomoSoft</span>
            )}
        </div>
    );
}