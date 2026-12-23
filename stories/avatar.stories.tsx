import type { Meta, StoryObj } from "@storybook/react-vite"
import { CheckIcon } from "lucide-react"

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/components/ui/avatar"

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  args: {
    children: <AvatarFallback>도훈</AvatarFallback>,
  },
  argTypes: {
    size: {
      control: "select",
      options: ["default", "sm", "lg"],
    },
  },
} satisfies Meta<typeof Avatar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Avatar {...args} size="sm" />
      <Avatar {...args} />
      <Avatar {...args} size="lg" />
    </div>
  ),
}

export const WithImage: Story = {
  args: {
    children: (
      <>
        <AvatarImage src="https://github.com/dohun0310.png" alt="김도훈" />
        <AvatarFallback>도훈</AvatarFallback>
      </>
    ),
  },
}

export const WithBadge: Story = {
  args: {
    size: "lg",
    children: (
      <>
        <AvatarFallback>도훈</AvatarFallback>
        <AvatarBadge>
          <CheckIcon />
          <span className="sr-only">인증됨</span>
        </AvatarBadge>
      </>
    ),
  },
}

export const Group: Story = {
  render: (args) => (
    <AvatarGroup>
      <Avatar {...args}>
        <AvatarFallback>도</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>민</AvatarFallback>
      </Avatar>
      <Avatar {...args}>
        <AvatarFallback>서</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  ),
}
