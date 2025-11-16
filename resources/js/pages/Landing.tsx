import { Head } from '@inertiajs/react';
import LandingLayout from '@/layouts/landing-layout';

export default function Landing() {
    return (
        <LandingLayout>
            <Head title="Bienvenido" />
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold">Landing Page</h1>
                {/* Contenido de tu landing */}
                landing page content
            </div>
        </LandingLayout>
    );
}