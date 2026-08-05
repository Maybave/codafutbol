import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">

      {/* Header */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b bg-white px-4 shadow-sm">

        <button
          type="button"
          aria-label="Abrir menú"
          className="text-2xl"
        >
          ☰
        </button>

        <h1 className="text-lg font-bold tracking-wide">
          CODAFUTBOL
        </h1>

        <button
          type="button"
          aria-label="Perfil"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white"
        >
          U
        </button>

      </header>

      {/* Contenido */}
      <main className="flex-1 overflow-y-auto p-4 pb-20">
        {children}
      </main>

      {/* Navegación inferior */}
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-white">

        <div className="mx-auto flex h-16 max-w-md items-center justify-around">

          <button className="flex flex-col items-center text-xs">
            <span>🏠</span>
            <span>Inicio</span>
          </button>

          <button className="flex flex-col items-center text-xs">
            <span>👥</span>
            <span>Personas</span>
          </button>

          <button className="flex flex-col items-center text-xs">
            <span>⚽</span>
            <span>Partidos</span>
          </button>

          <button className="flex flex-col items-center text-xs">
            <span>📅</span>
            <span>Design.</span>
          </button>

          <button className="flex flex-col items-center text-xs">
            <span>☰</span>
            <span>Más</span>
          </button>

        </div>

      </nav>

    </div>
  );
}