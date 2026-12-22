import { cleanup, fireEvent, render, screen, act, waitFor } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import BeatMachine from "../app/BeatMachine";
import NightRun from "../app/NightRun";
import WaveShop from "../app/WaveShop";
const props = { lang: "en", active: true, reduced: false } as const;
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const click = (name: string | RegExp) => fireEvent.click(button(name));
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

function synth() {
  const note = vi.fn();
  const param = {
    setValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
  };
  vi.stubGlobal(
    "AudioContext",
    class {
      currentTime = 0;
      createOscillator() {
        return { frequency: param, start: note, stop: vi.fn(), connect: (v: unknown) => v };
      }
      createGain() {
        return { gain: param, connect: vi.fn() };
      }
      close() {}
    },
  );
  return note;
}
test("pad input edits the sequence and reset restores the kit", () => {
  const note = synth();
  render(<BeatMachine {...props} />);
  expect(note).not.toHaveBeenCalled();
  click("Kick 2");
  expect(note).toHaveBeenCalledTimes(1);
  expect(button("Kick 2").getAttribute("aria-pressed")).toBe("true");
  fireEvent.change(screen.getByRole("slider"), { target: { value: "138" } });
  expect(screen.getByText("138")).toBeTruthy();
  click("Reset");
  expect(button("Kick 2").getAttribute("aria-pressed")).toBe("false");
  expect(screen.getByText("112")).toBeTruthy();
});
test("step playback stops when scrolling away", () => {
  vi.useFakeTimers();
  const note = synth();
  const { rerender } = render(<BeatMachine {...props} />);
  click("Play");
  act(() => vi.advanceTimersByTime(280));
  expect(note.mock.calls.length).toBeGreaterThan(3);
  rerender(<BeatMachine {...props} active={false} />);
  note.mockClear();
  act(() => vi.advanceTimersByTime(600));
  expect(note).not.toHaveBeenCalled();
  expect(button("Play")).toBeTruthy();
});
test("the cart keeps each finish and counts up to the latest total", async () => {
  render(<WaveShop {...props} />);
  click("Add to bag");
  expect(document.querySelector(".wave-bag i")).toBeTruthy();
  click("Graphite");
  click("Add to bag");
  click("Add to bag");
  click("Remove");
  expect(screen.getByLabelText("Bag 2 $498")).toBeTruthy();
  await waitFor(() => expect(screen.getByText("498")).toBeTruthy());
  click("Cobalt");
  click("Remove");
  expect(screen.getByLabelText("Bag 1 $249")).toBeTruthy();
});
test("reduced motion updates the total immediately without a flight", () => {
  render(<WaveShop {...props} reduced />);
  click("Copper");
  click("Add to bag");
  expect(screen.getByText("249")).toBeTruthy();
  expect(document.querySelector(".wave-bag i")).toBeNull();
});
function game(width = 1000, height = 500) {
  vi.useFakeTimers();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(function (
    this: HTMLCanvasElement,
  ) {
    return {
      canvas: this,
      drawImage: vi.fn(),
      fillRect: vi.fn(),
      clearRect: vi.fn(),
    } as unknown as CanvasRenderingContext2D;
  });
  vi.spyOn(HTMLCanvasElement.prototype, "clientWidth", "get").mockReturnValue(width);
  vi.spyOn(HTMLCanvasElement.prototype, "clientHeight", "get").mockReturnValue(height);
  return render(<NightRun {...props} />);
}
test("Space jumps, a cleared vent scores and restart resets", () => {
  game();
  fireEvent.keyDown(document.body, { code: "Space" });
  act(() => vi.advanceTimersByTime(1350));
  click("Jump");
  act(() => vi.advanceTimersByTime(500));
  expect(screen.getByText("001")).toBeTruthy();
  click("Restart");
  expect(screen.getByText("000")).toBeTruthy();
});
test("missing a jump ends the run, and leaving the scene pauses it", () => {
  const { rerender } = game();
  click("Jump");
  act(() => vi.advanceTimersByTime(2000));
  click("Restart");
  rerender(<NightRun {...props} active={false} />);
  act(() => vi.advanceTimersByTime(120));
  expect(button("Resume")).toBeTruthy();
});

test("a narrow screen gives a touch jump enough time to clear a vent", () => {
  game(375, 812);
  click("Jump");
  act(() => vi.advanceTimersByTime(850));
  click("Jump");
  act(() => vi.advanceTimersByTime(800));
  expect(screen.getByText("001")).toBeTruthy();
});
