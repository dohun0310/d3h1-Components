import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const meta = {
  title: "Components/Sheet",
  component: Sheet,
} satisfies Meta<typeof Sheet>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger asChild>
        <Button variant="outline">프로필 편집</Button>
      </SheetTrigger>
      <SheetContent className="break-keep">
        <SheetHeader>
          <SheetTitle>프로필 편집</SheetTitle>
          <SheetDescription>
            이력서 첫 화면에 보이는 정보를 고칩니다. 다 고쳤으면 저장을
            누르세요.
          </SheetDescription>
        </SheetHeader>
        <div className="grid gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="profile-name">이름</Label>
            <Input id="profile-name" defaultValue="홍길동" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="profile-role">직무</Label>
            <Input id="profile-role" defaultValue="프론트엔드 개발자" />
          </div>
        </div>
        <SheetFooter>
          <Button>저장</Button>
          <SheetClose asChild>
            <Button variant="outline">닫기</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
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
        <Sheet key={side} {...args}>
          <SheetTrigger asChild>
            <Button variant="outline">{label}</Button>
          </SheetTrigger>
          <SheetContent side={side} className="break-keep">
            <SheetHeader>
              <SheetTitle>글 목록 필터</SheetTitle>
              <SheetDescription>
                화면 {label}에서 열리는 시트입니다.
              </SheetDescription>
            </SheetHeader>
            <SheetFooter>
              <SheetClose asChild>
                <Button variant="outline">닫기</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  ),
}

export const WithoutCloseButton: Story = {
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger asChild>
        <Button variant="outline">기술 스택 보기</Button>
      </SheetTrigger>
      <SheetContent showCloseButton={false} className="break-keep">
        <SheetHeader>
          <SheetTitle>기술 스택</SheetTitle>
          <SheetDescription>
            이력서에 적은 기술을 분야별로 모았습니다.
          </SheetDescription>
        </SheetHeader>
        <ul className="grid gap-2 px-4 text-sm">
          <li>프론트엔드: React, Next.js, Tailwind CSS</li>
          <li>백엔드: Node.js, PostgreSQL</li>
          <li>도구: GitHub Actions, Docker</li>
        </ul>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">닫기</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}
