import type { Meta, StoryObj } from "@storybook/react-vite"

import { AspectRatio } from "@/components/ui/aspect-ratio"

const meta = {
  title: "Components/AspectRatio",
  component: AspectRatio,
  args: {
    ratio: 16 / 9,
    className:
      "flex items-center justify-center rounded-lg bg-muted text-sm text-muted-foreground",
    children: "블로그 글 대표 이미지",
  },
  render: (args) => (
    <div className="w-96">
      <AspectRatio {...args} />
    </div>
  ),
} satisfies Meta<typeof AspectRatio>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Square: Story = {
  args: {
    ratio: 1,
    children: "프로필 사진",
  },
  render: (args) => (
    <div className="w-48">
      <AspectRatio {...args} />
    </div>
  ),
}

export const Portrait: Story = {
  args: {
    ratio: 3 / 4,
    children: "이력서 증명사진",
  },
  render: (args) => (
    <div className="w-48">
      <AspectRatio {...args} />
    </div>
  ),
}
