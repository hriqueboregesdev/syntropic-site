/**
 * Código real exibido no filme: uma página Next.js (App Router) com Tailwind, válida e executável.
 * Conferido com o TypeScript e o ESLint do site antes de entrar no filme.
 */
export const SITE_CODE = `import Link from "next/link";

const paginas = [
  { nome: "Início", href: "/" },
  { nome: "Serviços", href: "/servicos" },
  { nome: "Sobre", href: "/sobre" },
  { nome: "Contato", href: "/contato" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <header className="flex justify-between p-6">
        <strong>Sua marca</strong>
        <nav className="flex gap-6 text-sm">
          {paginas.map((p) => (
            <Link key={p.href} href={p.href}>
              {p.nome}
            </Link>
          ))}
        </nav>
      </header>
      <section className="px-6 py-24">
        <h1 className="text-5xl font-bold">
          Seu site, pronto para crescer.
        </h1>
        <p className="mt-4 text-stone-600">
          Rápido, bonito e fácil de encontrar.
        </p>
        <Link
          href="/contato"
          className="mt-8 inline-block rounded-xl"
        >
          Fale com a gente
        </Link>
      </section>
    </main>
  );
}`;
