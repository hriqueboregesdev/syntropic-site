// Para testar o worker no Node: troca o módulo "cloudflare:email" (só existe na Cloudflare) por um falso.
import { register } from 'node:module';
register('data:text/javascript,' + encodeURIComponent(`
export async function resolve(s, c, n) { if (s === 'cloudflare:email') return { url: 'data:text/javascript,export class EmailMessage { constructor(...a) { this.a = a; } }', shortCircuit: true }; return n(s, c); }
`));
