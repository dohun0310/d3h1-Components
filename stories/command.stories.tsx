import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import {
  CalendarDaysIcon,
  FileTextIcon,
  FileUserIcon,
  SearchIcon,
  SettingsIcon,
  SquarePenIcon,
  TagsIcon,
  UserIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd } from "@/components/ui/kbd"

const meta = {
  title: "Components/Command",
  component: Command,
} satisfies Meta<typeof Command>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Command {...args} className="w-80 rounded-lg border shadow-md">
      <CommandInput placeholder="명령이나 검색어를 입력하세요" />
      <CommandList>
        <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
        <CommandGroup heading="바로 가기">
          <CommandItem>
            <SquarePenIcon />
            <span>새 글 쓰기</span>
          </CommandItem>
          <CommandItem>
            <CalendarDaysIcon />
            <span>시간표 만들기</span>
          </CommandItem>
          <CommandItem disabled>
            <FileUserIcon />
            <span>이력서 PDF로 내보내기</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="설정">
          <CommandItem>
            <UserIcon />
            <span>프로필</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <TagsIcon />
            <span>카테고리 관리</span>
            <CommandShortcut>⌘G</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            <span>환경 설정</span>
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

function CommandDialogDemo() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <SearchIcon />
        빠른 이동
        <Kbd>⌘K</Kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="이동할 곳이나 명령을 검색하세요" />
        <CommandList>
          <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
          <CommandGroup heading="블로그">
            <CommandItem onSelect={() => setOpen(false)}>
              <FileTextIcon />
              <span>전체 글</span>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <SquarePenIcon />
              <span>새 글 쓰기</span>
              <CommandShortcut>⌘N</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="서비스">
            <CommandItem onSelect={() => setOpen(false)}>
              <FileUserIcon />
              <span>이력서</span>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <CalendarDaysIcon />
              <span>시간표 마법사</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  )
}

export const Dialog: Story = {
  render: () => <CommandDialogDemo />,
}
