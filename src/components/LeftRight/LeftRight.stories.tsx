import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within, userEvent } from "@storybook/test";
import { LeftRight } from "./LeftRight";

const meta = {
  title: "Components/LeftRight",
  component: LeftRight,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    onLeftClick: fn(),
    onRightClick: fn(),
  },
} satisfies Meta<typeof LeftRight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const leftRight = canvas.getByTestId("ds-left-right");
    await expect(leftRight).toBeInTheDocument();

    // Click right button
    const rightButton = canvas.getByLabelText("Next");
    await userEvent.click(rightButton);
    await expect(args.onRightClick).toHaveBeenCalled();
  },
};

export const Disabled: Story = {
  args: {
    leftDisabled: true,
    rightDisabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const leftRight = canvas.getByTestId("ds-left-right");
    await expect(leftRight).toBeInTheDocument();
  },
};
