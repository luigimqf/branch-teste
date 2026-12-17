import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("página home", () => {
  it("renderiza um heading de nível 1 com o nome do projeto", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: "branch-teste" })).toBeVisible();
  });

  it("exibe o texto informando que é um site de teste para o issue-pilot", () => {
    render(<Home />);

    expect(screen.getByText("Este é um site de teste para o issue-pilot.")).toBeVisible();
  });
});
