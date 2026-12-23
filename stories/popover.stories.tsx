import type { Meta, StoryObj } from "@storybook/react-vite"
import { SlidersHorizontalIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

const meta = {
  title: "Components/Popover",
  component: Popover,
} satisfies Meta<typeof Popover>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">수강 신청 안내</Button>
      </PopoverTrigger>
      <PopoverContent className="break-keep">
        <PopoverHeader>
          <PopoverTitle>수강 신청 안내</PopoverTitle>
          <PopoverDescription>
            시간표 마법사에서 만든 시간표는 수강 신청 장바구니로 바로 옮길 수
            있습니다.
          </PopoverDescription>
        </PopoverHeader>
      </PopoverContent>
    </Popover>
  ),
}

export const WithForm: Story = {
  render: (args) => (
    <Popover {...args}>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <SlidersHorizontalIcon />
          시간표 조건
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 break-keep" align="start">
        <div className="grid gap-4">
          <PopoverHeader>
            <PopoverTitle>시간표 조건</PopoverTitle>
            <PopoverDescription>
              조건에 맞는 시간표만 추천합니다.
            </PopoverDescription>
          </PopoverHeader>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="min-credits">최소 학점</Label>
              <Input
                id="min-credits"
                type="number"
                defaultValue={12}
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="max-credits">최대 학점</Label>
              <Input
                id="max-credits"
                type="number"
                defaultValue={18}
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <Label htmlFor="day-off">공강 요일</Label>
              <Input
                id="day-off"
                defaultValue="금요일"
                className="col-span-2 h-8"
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  ),
}
