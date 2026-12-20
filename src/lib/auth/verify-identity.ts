import type { NextRequest } from "next/server";

/**
 * Diz se a identidade de quem fez a requisição foi verificada.
 *
 * O provedor de identidade ainda não foi definido (KAN-16, dúvida 1). Até lá,
 * a verificação falha fechada: nega todo acesso. Não lê nem registra cookies,
 * cabeçalhos de autorização ou tokens da requisição.
 */
export async function verifyIdentity(_request: NextRequest): Promise<boolean> {
  return false;
}
