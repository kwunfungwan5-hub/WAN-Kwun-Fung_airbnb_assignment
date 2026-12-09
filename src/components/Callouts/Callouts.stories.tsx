import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Callouts } from "./Callouts";
import thumbnail from "./assets/thumbnail.png";

const meta = {
  title: "Components/Callouts",
  component: Callouts,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    image: thumbnail,
    status: "Canceled",
    propertyName: "tiny house, tiny farm",
    reservationCode: "XMPQKAPZ6D",
  },
} satisfies Meta<typeof Callouts>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const callouts = canvas.getByTestId("ds-callouts");
    await expect(callouts).toBeInTheDocument();
  },
};
