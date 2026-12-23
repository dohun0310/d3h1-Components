import type { Meta, StoryObj } from "@storybook/react-vite"
import { ChevronsUpDownIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

const meta = {
  title: "Components/Collapsible",
  component: Collapsible,
  render: (args) => (
    <Collapsible {...args} className="flex w-80 flex-col gap-2">
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-sm font-semibold">장바구니에 담은 강좌 3개</h4>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm">
            <ChevronsUpDownIcon />
            <span className="sr-only">강좌 목록 열고 닫기</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <div className="flex justify-between rounded-md border px-4 py-2 text-sm">
        자료구조
        <span className="text-muted-foreground">3학점</span>
      </div>
      <CollapsibleContent className="flex flex-col gap-2">
        <div className="flex justify-between rounded-md border px-4 py-2 text-sm">
          운영체제
          <span className="text-muted-foreground">3학점</span>
        </div>
        <div className="flex justify-between rounded-md border px-4 py-2 text-sm">
          웹프로그래밍
          <span className="text-muted-foreground">3학점</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
} satisfies Meta<typeof Collapsible>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = {
  args: {
    defaultOpen: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
