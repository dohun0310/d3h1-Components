import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Dialog",
  component: Dialog,
} satisfies Meta<typeof Dialog>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">카테고리 추가</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>카테고리 추가</DialogTitle>
          <DialogDescription>
            블로그 글을 묶을 새 카테고리의 이름과 주소를 정하세요.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="category-name">이름</Label>
            <Input id="category-name" defaultValue="개발 일지" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="category-slug">주소</Label>
            <Input id="category-slug" defaultValue="dev-log" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">취소</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button>추가</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const FooterCloseButton: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger asChild>
        <Button variant="outline">강의 정보</Button>
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>자료구조</DialogTitle>
          <DialogDescription>2027학년도 1학기 전공필수</DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-muted-foreground">교수</dt>
          <dd>김민준</dd>
          <dt className="text-muted-foreground">강의실</dt>
          <dd>공학관 301호</dd>
          <dt className="text-muted-foreground">학점</dt>
          <dd>3학점</dd>
          <dt className="text-muted-foreground">요일과 교시</dt>
          <dd>월 2~3교시, 수 2교시</dd>
        </dl>
        <DialogFooter showCloseButton>
          <DialogClose asChild>
            <Button>시간표에 담기</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}
