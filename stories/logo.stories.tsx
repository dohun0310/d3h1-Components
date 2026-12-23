import type { Meta, StoryObj } from "@storybook/react-vite"

import { Logo } from "@/components/ui/logo"

const meta = {
  title: "Components/Logo",
  component: Logo,
} satisfies Meta<typeof Logo>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-6">
      <Logo {...args} className="h-6 w-auto" />
      <Logo {...args} className="h-8 w-auto" />
      <Logo {...args} className="h-12 w-auto" />
      <Logo {...args} />
    </div>
  ),
}

export const Colors: Story = {
  render: (args) => (
    <div className="flex items-center gap-6">
      <Logo {...args} className="h-12 w-auto" />
      <Logo {...args} className="h-12 w-auto text-muted-foreground" />
      <Logo {...args} className="h-12 w-auto text-orange-500" />
      <Logo {...args} className="h-12 w-auto text-purple-500" />
    </div>
  ),
}

export const WithText: Story = {
  render: (args) => (
    <a href="#" className="flex items-center gap-2">
      <Logo {...args} className="h-8 w-auto" aria-hidden="true" />
      <span className="text-xl font-semibold">d3h1</span>
    </a>
  ),
}
