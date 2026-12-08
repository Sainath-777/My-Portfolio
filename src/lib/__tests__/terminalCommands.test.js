import { describe, expect, it } from "vitest";
import { autocompleteTerminalInput, runTerminalCommand } from "../terminalCommands";

describe("terminalCommands", () => {
  it("returns help command list", () => {
    const res = runTerminalCommand("help");
    expect(res.action).toBe("output");
    expect(res.blocks[0].kind).toBe("keyValue");
    expect(res.blocks[0].entries.some((e) => e.key.includes("projects"))).toBe(true);
  });

  it("returns whoami profile details", () => {
    const res = runTerminalCommand("whoami");
    expect(res.action).toBe("output");
    expect(res.blocks[0].title).toBe("G Sainath Reddy");
  });

  it("lists and filters projects", () => {
    const all = runTerminalCommand("projects");
    expect(all.action).toBe("output");
    expect(all.blocks[0].items.length).toBeGreaterThanOrEqual(3);

    const filtered = runTerminalCommand("projects doc2u");
    expect(filtered.blocks[0].items.some((p) => p.slug === "doc2u")).toBe(true);
  });

  it("returns project case study details or error for unknown slug", () => {
    const ok = runTerminalCommand("project doc2u");
    expect(ok.action).toBe("output");
    expect(ok.blocks[0].subtitle).toContain("doc2u");

    const missing = runTerminalCommand("project does-not-exist");
    expect(missing.action).toBe("error");
  });

  it("handles skills, experience, education, and contact", () => {
    expect(runTerminalCommand("skills").blocks[0].items).toContain("Python");
    expect(runTerminalCommand("experience").blocks[0].items.length).toBeGreaterThan(0);
    expect(runTerminalCommand("education").blocks[0].items.length).toBeGreaterThan(0);
    expect(runTerminalCommand("contact").blocks[0].email).toContain("@");
  });

  it("handles theme, open, clear, reset, fullscreen, and unknown commands", () => {
    expect(runTerminalCommand("theme dark")).toMatchObject({ action: "theme", theme: "dark" });
    expect(runTerminalCommand("theme invalid").action).toBe("error");
    expect(runTerminalCommand("open projects")).toMatchObject({ action: "navigate", href: "/projects" });
    expect(runTerminalCommand("open doc2u")).toMatchObject({ action: "navigate", href: "/projects/doc2u" });
    expect(runTerminalCommand("clear").action).toBe("clear");
    expect(runTerminalCommand("reset").action).toBe("reset");
    expect(runTerminalCommand("fullscreen").action).toBe("fullscreen");
    expect(runTerminalCommand("minimize").action).toBe("minimize");
    expect(runTerminalCommand("foobar").action).toBe("error");
  });

  it("autocompletes command prefixes and project slugs", () => {
    expect(autocompleteTerminalInput("pro")).toBe("projects ");
    expect(autocompleteTerminalInput("project doc2")).toBe("project doc2u");
    expect(autocompleteTerminalInput("theme d")).toBe("theme dark");
  });
});
