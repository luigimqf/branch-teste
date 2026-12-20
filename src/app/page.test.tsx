import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("página home", () => {
  it("renderiza um heading de nível 1 com o nome do projeto", () => {
    render(<Home />);

    expect(screen.getByRole("heading", { level: 1, name: "Branch Teste" })).toBeVisible();
  });
});
