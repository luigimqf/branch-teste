// @vitest-environment node
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, type MockInstance, vi } from "vitest";
import { verifyIdentity } from "@/lib/auth/verify-identity";
import * as proxyModule from "./proxy";
import { proxy } from "./proxy";

vi.mock("@/lib/auth/verify-identity", () => ({
  verifyIdentity: vi.fn(),
}));

const verifyIdentityMock = vi.mocked(verifyIdentity);

const COOKIE_VALUE = "valor-secreto-do-cookie";
const TOKEN_VALUE = "token-secreto-de-teste";
const EMAIL = "pessoa@example.com";

function requestWithCredentials(path: string): NextRequest {
  return new NextRequest(`http://localhost${path}`, {
    headers: {
      authorization: `Bearer ${TOKEN_VALUE}`,
      cookie: `session=${COOKIE_VALUE}`,
      "x-user-email": EMAIL,
    },
  });
}

describe("proxy", () => {
  let consoleSpies: MockInstance[];

  beforeEach(() => {
    verifyIdentityMock.mockReset();
    consoleSpies = (["log", "info", "warn", "error", "debug"] as const).map((method) =>
      vi.spyOn(console, method).mockImplementation(() => {}),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("com identidade verificada, a requisição a / segue para a home", async () => {
    verifyIdentityMock.mockResolvedValue(true);

    const response = await proxy(new NextRequest("http://localhost/"));

    expect(verifyIdentityMock).toHaveBeenCalledTimes(1);
    expect(response.status).toBe(200);
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });

  it("sem identidade verificada, a requisição a / recebe 401", async () => {
    verifyIdentityMock.mockResolvedValue(false);

    const response = await proxy(new NextRequest("http://localhost/"));

    expect(response.status).toBe(401);
    expect(response.headers.get("x-middleware-next")).toBeNull();
  });

  it.each([
    "/",
    "/public",
    "/public/arquivo.txt",
    "/api/health",
    "/_next/static/chunk.js",
    "/favicon.ico",
  ])("sem identidade verificada, %s também recebe 401 (sem exceções de caminho)", async (path) => {
    verifyIdentityMock.mockResolvedValue(false);

    const response = await proxy(new NextRequest(`http://localhost${path}`));

    expect(response.status).toBe(401);
  });

  it("é aplicado a todos os caminhos: não declara matcher que exclua rotas", () => {
    expect("config" in proxyModule).toBe(false);
  });

  it("a resposta 401 e os logs não contêm cookies, tokens nem dados pessoais", async () => {
    verifyIdentityMock.mockResolvedValue(false);

    const response = await proxy(requestWithCredentials("/"));
    const body = await response.text();
    const headers = JSON.stringify([...response.headers.entries()]);

    expect(response.status).toBe(401);
    for (const sensitive of [COOKIE_VALUE, TOKEN_VALUE, EMAIL, "session=", "Bearer"]) {
      expect(body).not.toContain(sensitive);
      expect(headers).not.toContain(sensitive);
    }
    expect(response.headers.get("set-cookie")).toBeNull();
    for (const spy of consoleSpies) {
      expect(spy).not.toHaveBeenCalled();
    }
  });

  it("com identidade verificada, não registra cookies, tokens nem dados pessoais em logs", async () => {
    verifyIdentityMock.mockResolvedValue(true);

    await proxy(requestWithCredentials("/"));

    for (const spy of consoleSpies) {
      expect(spy).not.toHaveBeenCalled();
    }
  });
});
