import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { Story } from "../app/story";

beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
  }));
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  });
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("About keeps a named heading and one record when the sleeve flips", () => {
  const { container } = render(<Story lang="en" />);
  expect(screen.getByRole("heading", { name: "About", level: 2 })).toBeTruthy();
  expect(container.querySelectorAll(".lp")).toHaveLength(1);
  expect(container.querySelector(".album-ink")?.getAttribute("aria-hidden")).toBe("true");
  const spotify = screen.getByRole("button", { name: /Side B.*Spotify/ });
  fireEvent.click(spotify);
  expect(spotify.getAttribute("aria-pressed")).toBe("true");
  expect(container.querySelectorAll(".lp")).toHaveLength(1);
  expect(screen.getByRole("link", { name: /Spotify/ })).toBeTruthy();
});
