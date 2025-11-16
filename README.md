## Plantilla Laravel + Inertia + React

Base lista para construir dashboards modernos con Laravel 11, Inertia, React y Tailwind CSS v4. Incluye un layout con sidebar colapsable, header con acciones y soporte para tema claro/oscuro que puedes reutilizar en nuevos proyectos.

## Requisitos

- PHP 8.3
- Composer
- Node 20+
- SQLite/MySQL (opcional)

## Instalación rápida

```bash
cp .env.example .env             # Configura la base de datos si la usarás
composer install
php artisan key:generate
npm install
npm run dev                      # Cliente (Vite/Inertia)
php artisan serve                # API Laravel
```

Visita `http://localhost:8000/dashboard`.

## Estructura del layout

```
resources/js/
  layouts/
    app-layout.tsx                # Wrapper utilizado por las páginas
    app/app-sidebar-layout.tsx    # Sidebar + header + footer
  components/
    app-shell.tsx                 # Contenedor base (tema)
    app-sidebar.tsx               # Menú lateral
    app-header.tsx                # Barra superior
    app-content.tsx               # Título + breadcrumbs + tarjetas
    app-footer.tsx
```

- `AppShell` aplica los colores del tema.
- `AppSidebarLayout` orquesta sidebar, header, contenido y footer.
- `AppContent` muestra título y breadcrumbs, y soporta modo `fullWidth`.

## Crear páginas

1. Crea tu componente dentro de `resources/js/pages`. Puedes usar carpetas (`pages/Compras/Compras.tsx`).
2. Declara la ruta usando el mismo path:
   ```php
   Route::inertia('/compras', 'Compras/Compras')->name('compras');
   ```
3. Usa `AppLayout` dentro de la página:
   ```tsx
   import AppLayout from '@/layouts/app-layout';

   const breadcrumbs = [
     { title: 'Dashboard', href: '/dashboard' },
     { title: 'Compras', href: '/compras' },
   ];

   export default function Compras() {
     return (
       <AppLayout title="Compras" breadcrumbs={breadcrumbs}>
         {/* contenido */}
       </AppLayout>
     );
   }
   ```

## Props del layout

`AppLayout` exporta la interfaz `AppLayoutProps`:

| Prop        | Tipo                  | Descripción                                                                            |
|-------------|-----------------------|----------------------------------------------------------------------------------------|
| `title`     | `string`              | Texto que se muestra arriba del contenido.                                             |
| `breadcrumbs` | `BreadcrumbItem[]` | Resumen de navegación (`{ title, href }`).                                             |
| `fullWidth` | `boolean`            | Si es `true`, `AppContent` elimina el `max-width` y usa el ancho completo.             |

Ejemplo para un dashboard a pantalla completa:

```tsx
<AppLayout title="Dashboard" breadcrumbs={breadcrumbs} fullWidth>
  {/* widgets */}
</AppLayout>
```

## Sidebar

- Edita el arreglo `navItems` en `components/app-sidebar.tsx` para agregar o quitar apartados.
- El estado `collapsed` se maneja en `AppSidebarLayout`; al contraerlo se muestran tooltips con los nombres.
- En la parte inferior hay un perfil simulado (avatar + menú). Sustituye el objeto `user` para conectarlo a datos reales.

## Modo claro/oscuro

- `useAppearance` (`hooks/use-appearance.tsx`) guarda la preferencia en `localStorage` y cookie.
- `initializeTheme()` se ejecuta antes de montar Inertia (`resources/js/app.tsx`) y evita parpadeos.
- El switch 🌙/☀️ del header llama a `updateAppearance` y el resto de componentes usan clases `dark:` de Tailwind.

## Personalización

- Colores y tokens principales están en `resources/css/app.css`.
- Cambia el logo en `components/app-logo.tsx` o reemplaza `public/images/logosis.png`.
- Para nuevos layouts (landing, auth, etc.) crea archivos adicionales en `resources/js/layouts` reutilizando `AppShell`.

## Licencia

MIT. Si reutilizas la plantilla, siéntete libre de darle ⭐ en GitHub y compartir mejoras mediante PRs. ¡Éxitos construyendo tus próximos proyectos! 
