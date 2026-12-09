import preview from "../.storybook/preview";
import { expect } from "storybook/test";
import App from "./App";

const meta = preview.meta({
  component: App,
  tags: ["ai-generated"],
});

export default meta;

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const counter = canvas.getByRole("button", { name: /count is 0/i });
    await userEvent.click(counter);
    await expect(
      canvas.getByRole("button", { name: /count is 1/i }),
    ).toBeVisible();
  },
});

export const CssCheck = meta.story({
  play: async ({ canvas }) => {
    const counter = canvas.getByRole("button", { name: /count is 0/i });
    await expect(getComputedStyle(counter).borderRadius).toBe("5px");
  },
});
