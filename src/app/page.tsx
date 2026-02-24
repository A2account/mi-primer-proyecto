import Link from "next/link";

export default function HomePage() {
  return (
    <section className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Bienvenido a mi sitio
        </h1>
        <p className="mt-6 text-lg text-gray-400 sm:text-xl">
          Un espacio profesional construido con Next.js 15, TypeScript y
          Tailwind CSS. Diseñado para ser rápido, accesible y responsive.
        </p>
        <div className="mt-10">
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]"
          >
            Contactar
          </Link>
        </div>
      </div>
    </section>
  );
}
