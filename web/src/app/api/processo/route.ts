// Consulta de metadados de processo no Datajud. Fica no servidor para guardar a chave
// e porque a API do CNJ não aceita chamadas diretas do navegador.
// POST (e não GET) para o número do processo não aparecer em URL nem em log de acesso.

import { checkCnj, datajudAlias } from "@/lib/cnj";
import { DatajudError, fetchProcess, type Instance } from "@/lib/datajud";

export const maxDuration = 120; // o Datajud leva 30–50 s e às vezes passa de um minuto (ver lib/datajud.ts)

// O andamento muda pouco ao longo do dia: a mesma consulta repetida volta da memória, sem esperar o Datajud de novo.
// Só respostas boas entram; erros (limite, lentidão) são tentados de novo na próxima vez.
// ("use cache" não serve aqui: o erro lançado lá dentro perde a classe DatajudError e a mensagem amigável.)
// shortcut: cache por instância do servidor, some quando ela recicla; trocar por um Redis/KV se o uso crescer.
const CACHE_MS = 60 * 60 * 1000;
const cache = new Map<string, { at: number; instances: Instance[] }>();

async function cachedProcess(digits: string, alias: string): Promise<Instance[]> {
  const hit = cache.get(digits);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.instances;
  const instances = await fetchProcess(digits, alias);
  if (cache.size > 500) cache.delete(cache.keys().next().value!); // limite simples de memória
  cache.set(digits, { at: Date.now(), instances });
  return instances;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { numero?: unknown } | null;
  const check = checkCnj(typeof body?.numero === "string" ? body.numero : "");
  if (!check.ok) return Response.json({ error: check.reason }, { status: 400 });
  const cnj = check.cnj;

  const alias = datajudAlias(cnj);
  if (!alias) {
    return Response.json(
      { error: "Este tribunal (STF ou CNJ) não está disponível na API pública do Datajud." },
      { status: 422 },
    );
  }

  try {
    const instances = await cachedProcess(cnj.digits, alias);
    if (instances.length === 0) {
      return Response.json(
        { error: "Processo não encontrado no Datajud. Ele pode estar em segredo de justiça ou ainda não ter sido indexado." },
        { status: 404 },
      );
    }
    return Response.json({ numero: cnj.formatted, instances });
  } catch (e) {
    if (e instanceof DatajudError) return Response.json({ error: e.message }, { status: e.status });
    throw e;
  }
}
