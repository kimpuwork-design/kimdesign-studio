import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ProgressiveImage } from "@/components/media/ProgressiveImage";

vi.mock("@/contexts/AccessibilityContext", () => ({ useAccessibility: () => ({ reduceMotion: true }) }));
let root: Root;
let host: HTMLDivElement;
beforeEach(() => {
  host = document.createElement("div");
  root = createRoot(host);
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
});
afterEach(() => { act(() => root.unmount()); vi.restoreAllMocks(); });

it("does not start eager image probes for an off-screen photo", () => {
  const probe = vi.spyOn(window, "Image");
  act(() => root.render(createElement(ProgressiveImage, { src: "/photo.jpg", alt: "Photo" })));
  expect(probe).not.toHaveBeenCalled();
});

it("signals readiness from the actual image load event", () => {
  const ready = vi.fn();
  act(() => root.render(createElement(ProgressiveImage, { src: "/photo.jpg", alt: "Photo", onReady: ready })));
  expect(ready).not.toHaveBeenCalled();
  const photo = host.querySelector('img[alt="Photo"]');
  if (!photo) throw new Error("Missing photo");
  act(() => photo.dispatchEvent(new Event("load")));
  expect(ready).toHaveBeenCalledTimes(1);
});