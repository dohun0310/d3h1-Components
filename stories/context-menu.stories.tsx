import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

const meta = {
  title: "Components/ContextMenu",
  component: ContextMenu,
} satisfies Meta<typeof ContextMenu>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <ContextMenu {...args}>
      <ContextMenuTrigger className="flex h-40 w-80 items-center justify-center rounded-md border border-dashed text-sm">
        여기를 마우스 오른쪽 버튼으로 누르세요
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuItem>새 탭에서 열기</ContextMenuItem>
        <ContextMenuItem>
          링크 복사
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem disabled>
          글 수정
          <ContextMenuShortcut>⌘E</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>카테고리 이동</ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-44">
            <ContextMenuItem>개발</ContextMenuItem>
            <ContextMenuItem>일상</ContextMenuItem>
            <ContextMenuItem>회고</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          글 삭제
          <ContextMenuShortcut>⌘⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

function ContextMenuSelectionDemo() {
  const [showToc, setShowToc] = React.useState(true)
  const [showComments, setShowComments] = React.useState(false)
  const [sort, setSort] = React.useState("latest")

  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-40 w-80 items-center justify-center rounded-md border border-dashed text-sm">
        여기를 마우스 오른쪽 버튼으로 누르세요
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56">
        <ContextMenuLabel inset>보기</ContextMenuLabel>
        <ContextMenuCheckboxItem checked={showToc} onCheckedChange={setShowToc}>
          목차 표시
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem
          checked={showComments}
          onCheckedChange={setShowComments}
        >
          댓글 표시
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuLabel inset>정렬</ContextMenuLabel>
        <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
          <ContextMenuRadioItem value="latest">최신순</ContextMenuRadioItem>
          <ContextMenuRadioItem value="popular">인기순</ContextMenuRadioItem>
          <ContextMenuRadioItem value="comments">댓글순</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export const CheckboxAndRadio: Story = {
  render: () => <ContextMenuSelectionDemo />,
}
