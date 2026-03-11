import { beforeEach, expect, it, vi } from "vitest";

const toPngMock = vi.fn(async (_node: HTMLElement) => "data:image/png;base64,abc");

vi.mock("html-to-image", () => ({
  toPng: (node: HTMLElement) => toPngMock(node),
}));

import { exportNodeAsPng } from "./export-image";

beforeEach(() => {
  toPngMock.mockClear();
});

it("requests a png export with the board element", async () => {
  const node = document.createElement("div");
  const click = vi.fn();
  const originalCreateElement = document.createElement.bind(document);

  vi.spyOn(document, "createElement").mockImplementation((tagName: string) => {
    const element = originalCreateElement(tagName);

    if (tagName === "a") {
      Object.defineProperty(element, "click", {
        value: click,
      });
    }

    return element;
  });

  await exportNodeAsPng(node, "q1-board");

  expect(toPngMock).toHaveBeenCalledWith(node);
  expect(click).toHaveBeenCalled();
});
