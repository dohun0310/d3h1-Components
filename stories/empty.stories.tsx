import type { Meta, StoryObj } from "@storybook/react-vite"
import { CalendarXIcon, FileTextIcon, SearchIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

const meta = {
  title: "Components/Empty",
  component: Empty,
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileTextIcon />
        </EmptyMedia>
        <EmptyTitle>아직 작성한 글이 없습니다</EmptyTitle>
        <EmptyDescription>
          첫 글을 발행하면 이곳에 블로그 글 목록이 나타납니다.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>새 글 작성</Button>
      </EmptyContent>
    </Empty>
  ),
} satisfies Meta<typeof Empty>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: {
    className: "border",
  },
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <CalendarXIcon />
        </EmptyMedia>
        <EmptyTitle>저장한 시간표가 없습니다</EmptyTitle>
        <EmptyDescription>
          듣고 싶은 강좌를 장바구니에 담고 시간표를 만들어 저장해 보세요.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <div className="flex gap-2">
          <Button>시간표 만들기</Button>
          <Button variant="outline">강좌 찾기</Button>
        </div>
      </EmptyContent>
    </Empty>
  ),
}

export const WithAvatar: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia>
          <Avatar size="lg">
            <AvatarFallback>도훈</AvatarFallback>
          </Avatar>
        </EmptyMedia>
        <EmptyTitle>아직 공개한 프로젝트가 없습니다</EmptyTitle>
        <EmptyDescription>
          이력서에 프로젝트를 추가하면 이곳에 표시됩니다.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">프로젝트 추가</Button>
      </EmptyContent>
    </Empty>
  ),
}

export const NoResults: Story = {
  render: (args) => (
    <Empty {...args}>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchIcon />
        </EmptyMedia>
        <EmptyTitle>검색 결과가 없습니다</EmptyTitle>
        <EmptyDescription>
          다른 강좌명이나 교수명으로 검색하거나 <a href="#">필터를 초기화</a>해
          보세요.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  ),
}
