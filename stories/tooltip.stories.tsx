import type { Meta, StoryObj } from "@storybook/react-vite"
import { SaveIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline">임시 저장</Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>작성 중인 글을 임시로 저장합니다</p>
      </TooltipContent>
    </Tooltip>
  ),
}

const sides = [
  { side: "top", label: "위" },
  { side: "right", label: "오른쪽" },
  { side: "bottom", label: "아래" },
  { side: "left", label: "왼쪽" },
] as const

export const Sides: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {sides.map(({ side, label }) => (
        <Tooltip key={side} {...args}>
          <TooltipTrigger asChild>
            <Button variant="outline">{label}</Button>
          </TooltipTrigger>
          <TooltipContent side={side}>
            <p>{label}에 보이는 도움말</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
}

export const WithShortcut: Story = {
  render: (args) => (
    <Tooltip {...args}>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="저장">
          <SaveIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <div className="flex items-center gap-2">
          저장 <Kbd>⌘S</Kbd>
        </div>
      </TooltipContent>
    </Tooltip>
  ),
}
