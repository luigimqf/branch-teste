// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { verifyIdentity } from "./verify-identity";

describe("verifyIdentity", () => {
  it("nega a identidade enquanto nenhum provedor está configurado", async () => {
    const request = new NextRequest("http://localhost/");

    await expect(verifyIdentity(request)).resolves.toBe(false);
  });

  it("nega mesmo quando a requisição traz cookie e cabeçalho de autorização", async () => {
    const request = new NextRequest("http://localhost/", {
      headers: {
        authorization: "Bearer token-de-teste",
        cookie: "session=valor-de-teste",
      },
    });

    await expect(verifyIdentity(request)).resolves.toBe(false);
  });
});
