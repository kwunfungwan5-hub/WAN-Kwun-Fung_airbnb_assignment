import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "@storybook/test";
import { Card } from "./Card";
import cardImage from "./assets/card-image.png";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    image: cardImage,
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: "4.91",
    isSuperhost: true,
    isFavorite: false,
  },
  argTypes: {
    subtitle: { control: "text" },
    dates: { control: "text" },
    rating: { control: "text" },
    isSuperhost: { control: "boolean" },
    isFavorite: { control: "boolean" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");
    await expect(card).toBeInTheDocument();
  },
};

export const WithSuperhost: Story = {
  args: { isSuperhost: true },
};

export const Favorite: Story = {
  args: { isFavorite: true },
};

export const Discount: Story = {
  args: {
    price: "$128",
    originalPrice: "$289",
  },
};
