import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

describe("ambiente de testes", () => {
  it("renderiza componentes React no DOM do jsdom com os matchers do Testing Library", () => {
    render(<p>ambiente pronto</p>);

    expect(screen.getByText("ambiente pronto")).toBeInTheDocument();
  });
});
