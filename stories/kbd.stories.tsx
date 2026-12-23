import type { Meta, StoryObj } from "@storybook/react-vite"
import { SaveIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const meta = {
  title: "Components/Kbd",
  component: Kbd,
  args: {
    children: "Ctrl",
  },
} satisfies Meta<typeof Kbd>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Group: Story = {
  render: (args) => (
    <div className="flex flex-col items-center gap-4">
      <KbdGroup>
        <Kbd {...args}>⌘</Kbd>
        <Kbd {...args}>⇧</Kbd>
        <Kbd {...args}>⌥</Kbd>
        <Kbd {...args}>⌃</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd {...args}>Ctrl</Kbd>
        <span>+</span>
        <Kbd {...args}>B</Kbd>
      </KbdGroup>
    </div>
  ),
}

export const InText: Story = {
  render: (args) => (
    <p className="text-sm text-muted-foreground">
      <KbdGroup>
        <Kbd {...args}>⌘</Kbd>
        <Kbd {...args}>K</Kbd>
      </KbdGroup>
      를 누르면 블로그 글을 검색할 수 있습니다.
    </p>
  ),
}

export const InTooltip: Story = {
  render: (args) => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="임시 저장">
            <SaveIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent className="flex items-center gap-2">
          임시 저장
          <KbdGroup>
            <Kbd {...args}>Ctrl</Kbd>
            <Kbd {...args}>S</Kbd>
          </KbdGroup>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
}
