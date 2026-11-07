import Link from "next/link";

export const metadata = { title: "Destino pendente" };

export default async function DestinoPendente({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  return (
    <main id="main-content" className="mx-auto max-w-[720px] px-8 py-32">
      <p className="text-[13px] text-[var(--color-gray-600)]">Reconstrução local · destino pendente</p>
      <h1 className="mt-4 font-serif text-4xl">Esta página ainda não foi reconstruída.</h1>
      <p className="mt-6 text-[var(--color-gray-700)]">
        O link original é apenas uma referência documental e não é acionado:
      </p>
      <p className="mt-2 break-all rounded-lg bg-[var(--color-gray-100)] p-4 font-mono text-sm">{ref ?? "(sem referência)"}</p>
      <Link className="mt-8 inline-block underline" href="/">Voltar para a home</Link>
    </main>
  );
}
