/** Texto corrido em que o nome da empresa sai sempre na fonte da marca. */
export function ComMarca({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(Syntropic Studio|Syntropic)/).map((parte, i) => (i % 2 ? <span key={i} className="s-marca">{parte}</span> : parte))}
    </>
  );
}
