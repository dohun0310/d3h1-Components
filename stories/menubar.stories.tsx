import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

const meta = {
  title: "Components/Menubar",
  component: Menubar,
} satisfies Meta<typeof Menubar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Menubar {...args}>
      <MenubarMenu>
        <MenubarTrigger>파일</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            새 글 <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            임시 저장 <MenubarShortcut>⌘S</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>불러오기</MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>내보내기</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>HTML</MenubarItem>
              <MenubarItem>PDF</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            인쇄 <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>편집</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            실행 취소 <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            다시 실행 <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            잘라내기 <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            복사 <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            붙여넣기 <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">글 삭제</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>도움말</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>단축키 목록</MenubarItem>
          <MenubarItem>Markdown 문법</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
}

function MenubarSelectionDemo() {
  const [showPreview, setShowPreview] = React.useState(true)
  const [showToc, setShowToc] = React.useState(false)
  const [category, setCategory] = React.useState("dev")

  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>보기</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem
            checked={showPreview}
            onCheckedChange={setShowPreview}
          >
            미리 보기
          </MenubarCheckboxItem>
          <MenubarCheckboxItem checked={showToc} onCheckedChange={setShowToc}>
            목차
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem inset>전체 화면</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>카테고리</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel inset>글 카테고리</MenubarLabel>
          <MenubarSeparator />
          <MenubarRadioGroup value={category} onValueChange={setCategory}>
            <MenubarRadioItem value="dev">개발</MenubarRadioItem>
            <MenubarRadioItem value="daily">일상</MenubarRadioItem>
            <MenubarRadioItem value="retro">회고</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}

export const CheckboxAndRadio: Story = {
  render: () => <MenubarSelectionDemo />,
}
