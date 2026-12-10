import type { Meta, StoryObj } from "@storybook/react";
import HomePage from "../../my-website/pages/HomePage";

const meta = {
  title: "Pages/Home",
  component: HomePage,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    viewport: { defaultViewport: "desktop1440" },
    design: { type: "figma", url: "https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=389-2752" },
  },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithSearchFilter: Story = {
  parameters: {
    docs: { description: { story: "Home page with search filtering stays by place name." } },
  },
};

export const WithCategoryFilter: Story = {
  parameters: {
    docs: { description: { story: "Home page with category chips (Hotels, Motel, Guesthouse, Resort) filtering stays." } },
  },
};
