import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ServiceTab } from "./ServiceTab";
import { ServiceIcon } from "../ServiceIcon";

const FIGMA_URL =
  "https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=418-3150";

const meta = {
  title: "Components/ServiceTab",
  component: ServiceTab,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
  },
  args: { label: "All", selected: false },
  argTypes: {
    label: { control: "text" },
    selected: { control: "boolean" },
  },
} satisfies Meta<typeof ServiceTab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: "All", selected: false },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    await expect(tab).toBeInTheDocument();
  },
};

export const Selected: Story = {
  args: { label: "All", selected: true },
};

export const ClickFiresOnce: Story = {
  args: { label: "All", onClick: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tab = canvas.getByTestId("ds-service-tab");
    await userEvent.click(tab);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <ServiceTab label="All" />
        <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Default</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <ServiceTab label="All" />
        <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Hover</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <ServiceTab label="All" selected />
        <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Selected</span>
      </div>
    </div>
  ),
};

export const HomeExamples: Story = {
  parameters: {
    controls: { disable: true },
    design: { type: "figma", url: "https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=418-8303" },
  },
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
      <img src="/all.svg" alt="All" width={160} height={160} style={{ borderRadius: 16 }} />
      <img src="/homes.svg" alt="Homes" width={160} height={160} style={{ borderRadius: 16 }} />
      <img src="/hotels.svg" alt="Hotels" width={160} height={160} style={{ borderRadius: 16 }} />
      <img src="/experiences.svg" alt="Experiences" width={160} height={160} style={{ borderRadius: 16 }} />
      <img src="/services.svg" alt="Services" width={160} height={160} style={{ borderRadius: 16 }} />
    </div>
  ),
};
