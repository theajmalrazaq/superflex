import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const appStyles = readFileSync(new URL("../../src/styles/tailwind.css", import.meta.url), "utf8");
const loginStyles = readFileSync(new URL("../../src/styles/login.css", import.meta.url), "utf8");

describe("scrollbar styles", () => {
  it("shows themed scrollbars throughout the app", () => {
    expect(appStyles).toContain("scrollbar-width: thin;");
    expect(appStyles).toContain("width: 10px;");
    expect(appStyles).toContain("background-color: rgba(35, 0, 82, 0.28);");
    expect(appStyles).toContain(".dark *::-webkit-scrollbar-thumb");
    expect(appStyles).not.toContain(".scrollbar-hide");
    expect(appStyles).not.toContain("body::-webkit-scrollbar");
    expect(appStyles).not.toContain("html::-webkit-scrollbar");
  });

  it("hides scrollbars on the login page", () => {
    expect(loginStyles).toContain("scrollbar-width: none !important;");
    expect(loginStyles).toContain("html:has(body.superflex-login-page)::-webkit-scrollbar");
    expect(loginStyles).toContain("body.superflex-login-page::-webkit-scrollbar");
  });
});
