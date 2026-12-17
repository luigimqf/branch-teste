import { type NextRequest, NextResponse } from "next/server";
import { verifyIdentity } from "@/lib/auth/verify-identity";

// Sem `config.matcher`, de propósito: o proxy roda em todos os caminhos, sem
// exceção. Uma exceção futura (health check, webhook assinado) precisa ser
// declarada aqui, explicitamente.

export async function proxy(request: NextRequest): Promise<NextResponse> {
  if (await verifyIdentity(request)) {
    return NextResponse.next();
  }

  // A resposta não ecoa nada da requisição (cookies, cabeçalhos, tokens).
  return new NextResponse("Não autorizado", {
    status: 401,
    headers: {
      "cache-control": "no-store",
      "content-type": "text/plain; charset=utf-8",
    },
  });
}
