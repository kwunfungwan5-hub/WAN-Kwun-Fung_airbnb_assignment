import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: { variant: "main" },
  argTypes: {
    variant: {
      control: "inline-radio",
      options: ["main", "detail", "stays", "expanded"],
    },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {
  args: { variant: "main" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
  },
};

export const Detail: Story = {
  args: { variant: "detail" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
  },
};

export const Stays: Story = {
  args: { variant: "stays" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
  },
};

export const Expanded: Story = {
  args: { variant: "expanded" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    await expect(nav).toBeInTheDocument();
  },
};
