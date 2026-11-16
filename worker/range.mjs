// Pedidos parciais (Range) para áudio e vídeo. O Safari do iPhone só toca <video> quando o servidor
// responde "Range: bytes=..." com 206 Partial Content; os arquivos estáticos vinham sempre com 200 e o arquivo inteiro.
const MIDIA = /\.(mp4|m4v|webm|mov|mp3|m4a)$/i;

export async function comRange(request, res, caminho) {
  if (!MIDIA.test(caminho)) return res;
  const h = new Headers(res.headers);
  h.set("Accept-Ranges", "bytes");
  const range = request.headers.get("Range");
  if (!range || res.status !== 200) return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  const m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  const buf = await res.arrayBuffer();
  const tam = buf.byteLength;
  if (!m || (!m[1] && !m[2])) return new Response(buf, { status: 200, headers: h });
  const ini = m[1] ? Number(m[1]) : Math.max(0, tam - Number(m[2]));
  const fim = m[1] && m[2] ? Math.min(Number(m[2]), tam - 1) : tam - 1;
  if (ini >= tam || ini > fim) {
    h.set("Content-Range", `bytes */${tam}`);
    h.delete("Content-Length");
    return new Response(null, { status: 416, headers: h });
  }
  h.set("Content-Range", `bytes ${ini}-${fim}/${tam}`);
  h.set("Content-Length", String(fim - ini + 1));
  return new Response(buf.slice(ini, fim + 1), { status: 206, headers: h });
}
