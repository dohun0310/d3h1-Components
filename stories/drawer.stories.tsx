import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  argTypes: {
    direction: {
      control: "select",
      options: ["top", "right", "bottom", "left"],
    },
  },
} satisfies Meta<typeof Drawer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger asChild>
        <Button variant="outline">강의 정보 보기</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>자료구조</DrawerTitle>
            <DrawerDescription>전공 필수 · 3학점</DrawerDescription>
          </DrawerHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 px-4 text-sm">
            <dt className="text-muted-foreground">교수</dt>
            <dd>이서연</dd>
            <dt className="text-muted-foreground">강의실</dt>
            <dd>공학관 301호</dd>
            <dt className="text-muted-foreground">시간</dt>
            <dd>월 1, 2교시 · 수 3교시</dd>
          </dl>
          <DrawerFooter>
            <Button>시간표에 담기</Button>
            <DrawerClose asChild>
              <Button variant="outline">닫기</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  ),
}

const directions = [
  { direction: "top", label: "위" },
  { direction: "right", label: "오른쪽" },
  { direction: "bottom", label: "아래" },
  { direction: "left", label: "왼쪽" },
] as const

export const Directions: Story = {
  render: (args) => (
    <div className="flex flex-wrap gap-2">
      {directions.map(({ direction, label }) => (
        <Drawer key={direction} {...args} direction={direction}>
          <DrawerTrigger asChild>
            <Button variant="outline">{label}</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>글 목록 필터</DrawerTitle>
              <DrawerDescription>
                화면 {label}에서 열리는 드로어입니다.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter>
              <DrawerClose asChild>
                <Button variant="outline">닫기</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
}
