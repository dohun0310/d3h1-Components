import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Icon, type IconName } from "@/components/ui/icon"

const icons: { name: IconName; label: string }[] = [
  { name: "link", label: "링크" },
  { name: "search", label: "검색" },
  { name: "instagram", label: "Instagram" },
  { name: "facebook", label: "Facebook" },
  { name: "github", label: "GitHub" },
  { name: "x", label: "X" },
]

const socialIcons = icons.filter(
  (icon) => icon.name !== "link" && icon.name !== "search"
)

const meta = {
  title: "Components/Icon",
  component: Icon,
  args: {
    name: "github",
  },
  argTypes: {
    name: {
      control: "select",
      options: ["link", "search", "instagram", "facebook", "github", "x"],
    },
  },
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AllIcons: Story = {
  render: (args) => (
    <div className="grid grid-cols-3 gap-6">
      {icons.map((icon) => (
        <div key={icon.name} className="flex flex-col items-center gap-2">
          <Icon {...args} name={icon.name} />
          <span className="text-xs text-muted-foreground">{icon.label}</span>
        </div>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      <Icon {...args} className="size-4" />
      <Icon {...args} className="size-5" />
      <Icon {...args} />
      <Icon {...args} className="size-8" />
      <Icon {...args} className="size-10" />
    </div>
  ),
}

export const SocialLinks: Story = {
  render: (args) => (
    <div className="flex items-center gap-1">
      {socialIcons.map((icon) => (
        <Button key={icon.name} variant="ghost" size="icon" asChild>
          <a href="#" aria-label={`${icon.label} 프로필`}>
            <Icon {...args} name={icon.name} className="size-5" />
          </a>
        </Button>
      ))}
    </div>
  ),
}
