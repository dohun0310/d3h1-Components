import type { Meta, StoryObj } from "@storybook/react-vite"

import { Separator } from "@/components/ui/separator"

const meta = {
  title: "Components/Separator",
  component: Separator,
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof Separator>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="flex w-80 flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <h4 className="text-sm leading-none font-medium">d3h1 블로그</h4>
        <p className="text-sm text-muted-foreground">
          개발하며 배운 것을 기록합니다.
        </p>
      </div>
      <Separator {...args} />
      <p className="text-sm">
        Next.js, React, TypeScript를 주로 다루고 가끔 회고도 씁니다.
      </p>
    </div>
  ),
}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
  render: (args) => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <span>글</span>
      <Separator {...args} />
      <span>카테고리</span>
      <Separator {...args} />
      <span>이력서</span>
    </div>
  ),
}
