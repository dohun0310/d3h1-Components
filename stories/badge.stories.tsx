import type { Meta, StoryObj } from "@storybook/react-vite"
import { BadgeCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

const meta = {
  title: "Components/Badge",
  component: Badge,
  args: {
    children: "개발",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "accent",
        "destructive",
        "outline",
        "ghost",
        "link",
      ],
    },
  },
} satisfies Meta<typeof Badge>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args}>기본</Badge>
      <Badge {...args} variant="secondary">
        보조
      </Badge>
      <Badge {...args} variant="accent">
        강조
      </Badge>
      <Badge {...args} variant="destructive">
        위험
      </Badge>
      <Badge {...args} variant="outline">
        외곽선
      </Badge>
      <Badge {...args} variant="ghost">
        고스트
      </Badge>
      <Badge {...args} variant="link">
        링크
      </Badge>
    </div>
  ),
}

export const WithIcon: Story = {
  args: {
    variant: "secondary",
    children: (
      <>
        <BadgeCheckIcon />
        재직 중
      </>
    ),
  },
}

export const AsLink: Story = {
  args: {
    variant: "outline",
  },
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge {...args} asChild>
        <a href="#">개발</a>
      </Badge>
      <Badge {...args} asChild>
        <a href="#">회고</a>
      </Badge>
      <Badge {...args} asChild>
        <a href="#">일상</a>
      </Badge>
    </div>
  ),
}
