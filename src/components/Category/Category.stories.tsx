import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, within, userEvent } from "@storybook/test";
import { Category } from "./Category";

const meta = {
  title: "Components/Category",
  component: Category,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    categories: ["Hotels", "Motel", "Guesthouse", "Resort"],
    selectedCategory: "Hotels",
    onCategoryChange: fn(),
  },
  argTypes: {
    selectedCategory: { control: "select" },
  },
} satisfies Meta<typeof Category>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const category = canvas.getByTestId("ds-category");
    await expect(category).toBeInTheDocument();

    // Click the second chip
    const buttons = canvas.getAllByRole("button");
    const secondButton = buttons[1]!;
    await userEvent.click(secondButton);
    await expect(args.onCategoryChange).toHaveBeenCalled();
  },
};

export const NoSelection: Story = {
  args: {
    selectedCategory: undefined,
  },
};

export const ManyCategories: Story = {
  args: {
    categories: ["Hotels", "Motel", "Guesthouse", "Resort", "Villa", "Apartment", "Hostel"],
    selectedCategory: "Villa",
  },
};
