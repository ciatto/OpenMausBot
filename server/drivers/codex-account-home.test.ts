import { describe, expect, it } from "vitest";
import { chatgptAccountHome, chatgptAccountSignsInByDevice } from "./codex-account-home.ts";

describe("self-hosted Codex device sign-in", () => {
  const plan = { authMode: "chatgpt-plan" };
  const env = { OMB_CODEX_DEVICE_AUTH_INSTANCE_IDS: "acct-2, acct-3, acct-4" };

  it("opts in only the exact configured ChatGPT accounts", () => {
    for (const id of ["acct-2", "acct-3", "acct-4"]) {
      expect(chatgptAccountSignsInByDevice(plan, env, id)).toBe(true);
    }
    for (const id of ["codex", "acct-1", "acct-20", ""]) {
      expect(chatgptAccountSignsInByDevice(plan, env, id)).toBe(false);
    }
    expect(chatgptAccountSignsInByDevice({}, env, "acct-2")).toBe(false);
    expect(chatgptAccountSignsInByDevice(plan, {}, "acct-2")).toBe(false);
  });

  it("retains cloud behavior and isolates homes", () => {
    expect(chatgptAccountSignsInByDevice(plan, { OMB_CLOUD_ROLE: "home" })).toBe(true);
    expect(chatgptAccountSignsInByDevice(plan, { OMB_ADMIN_URL: "https://example.test" })).toBe(true);
    expect(new Set(["acct-2", "acct-3", "acct-4"].map((id) => chatgptAccountHome(id, "/test"))).size).toBe(3);
  });
});
