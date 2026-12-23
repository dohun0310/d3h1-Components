import type { Meta, StoryObj } from "@storybook/react-vite"
import { CalendarIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

const meta = {
  title: "Components/HoverCard",
  component: HoverCard,
} satisfies Meta<typeof HoverCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <HoverCard {...args}>
      <HoverCardTrigger asChild>
        <Button variant="link">@d3h1</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-80 break-keep">
        <div className="flex gap-4">
          <Avatar>
            <AvatarFallback>D3</AvatarFallback>
          </Avatar>
          <div className="grid gap-1">
            <h4 className="text-sm font-semibold">@d3h1</h4>
            <p className="text-sm">
              블로그와 이력서, 시간표 마법사를 만들고 있습니다.
            </p>
            <div className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
              <CalendarIcon className="size-3.5" />
              2021년 3월부터 기록하고 있습니다
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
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
        <HoverCard key={side} {...args}>
          <HoverCardTrigger asChild>
            <Button variant="outline">{label}</Button>
          </HoverCardTrigger>
          <HoverCardContent side={side} className="w-56 break-keep">
            <div className="grid gap-1 text-sm">
              <h4 className="font-semibold">자료구조</h4>
              <p className="text-muted-foreground">
                이서연 교수 · 공학관 301호
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  ),
}
