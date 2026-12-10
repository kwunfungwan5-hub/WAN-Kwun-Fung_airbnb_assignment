import type { Meta, StoryObj } from "@storybook/react";
import DetailPage from "../../my-website/pages/DetailPage";

const meta = {
  title: "Pages/Listing Detail",
  component: DetailPage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "desktop1440" },
    design: { type: "figma", url: "https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=812-393" },
  },
} satisfies Meta<typeof DetailPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ListingDetail: Story = {};
