import type { Meta, StoryObj } from "@storybook/react";
import { ServiceIcon } from "./ServiceIcon";
import type { ServiceIconVariant } from "./ServiceIcon";

const FIGMA_URL =
  "https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=418-3128";

const meta = {
  title: "Components/ServiceIcon",
  component: ServiceIcon,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { variant: "all" },
  argTypes: {
    variant: {
      control: "select",
      options: ["all", "homes", "hotels", "experiences", "services"],
    },
  },
} satisfies Meta<typeof ServiceIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

const variants: ServiceIconVariant[] = ["all", "homes", "hotels", "experiences", "services"];

export const All: Story = { args: { variant: "all" } };
export const Homes: Story = { args: { variant: "homes" } };
export const Hotels: Story = { args: { variant: "hotels" } };
export const Experiences: Story = { args: { variant: "experiences" } };
export const Services: Story = { args: { variant: "services" } };

export const Grid: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, auto)", gap: 24 }}>
      {variants.map((v) => (
        <div key={v} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <ServiceIcon variant={v} />
          <span style={{ fontSize: 12, color: "var(--color-text-secondary)", textTransform: "capitalize" }}>
            {v}
          </span>
        </div>
      ))}
    </div>
  ),
};
