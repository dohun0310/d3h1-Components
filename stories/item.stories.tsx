import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import {
  BadgeCheckIcon,
  CalendarDaysIcon,
  ChevronRightIcon,
  FileTextIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

const posts = [
  { title: "Next.js로 블로그를 다시 만들었습니다", category: "개발" },
  { title: "LCP를 개선한 방법", category: "개발" },
  { title: "2025년 회고", category: "잡담" },
]

const meta = {
  title: "Components/Item",
  component: Item,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "muted"],
    },
    size: {
      control: "select",
      options: ["default", "sm"],
    },
  },
  render: (args) => (
    <Item {...args} className="w-96">
      <ItemMedia variant="icon">
        <CalendarDaysIcon />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>신한대학교 시간표 마법사</ItemTitle>
        <ItemDescription>
          강좌 수집부터 조합 생성, 배포까지 직접 만든 시간표 서비스입니다.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          자세히
        </Button>
      </ItemActions>
    </Item>
  ),
} satisfies Meta<typeof Item>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-96 flex-col gap-4">
      <Item {...args}>
        <ItemContent>
          <ItemTitle>기본</ItemTitle>
          <ItemDescription>
            배경과 테두리 없이 내용만 보여 줍니다.
          </ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args} variant="outline">
        <ItemContent>
          <ItemTitle>외곽선</ItemTitle>
          <ItemDescription>테두리로 항목의 경계를 드러냅니다.</ItemDescription>
        </ItemContent>
      </Item>
      <Item {...args} variant="muted">
        <ItemContent>
          <ItemTitle>흐린 배경</ItemTitle>
          <ItemDescription>옅은 배경으로 항목을 구분합니다.</ItemDescription>
        </ItemContent>
      </Item>
    </div>
  ),
}

export const Small: Story = {
  args: {
    variant: "outline",
    size: "sm",
    asChild: true,
  },
  render: (args) => (
    <Item {...args} className="w-96">
      <a href="#">
        <ItemMedia>
          <BadgeCheckIcon className="size-5" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>재학생 인증을 마쳤습니다.</ItemTitle>
        </ItemContent>
        <ItemActions>
          <ChevronRightIcon className="size-4" />
        </ItemActions>
      </a>
    </Item>
  ),
}

export const Group: Story = {
  render: (args) => (
    <ItemGroup className="w-96">
      {posts.map((post, index) => (
        <React.Fragment key={post.title}>
          {index > 0 && <ItemSeparator />}
          <Item {...args}>
            <ItemMedia variant="icon">
              <FileTextIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{post.title}</ItemTitle>
              <ItemDescription>{post.category}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <ChevronRightIcon className="size-4" />
            </ItemActions>
          </Item>
        </React.Fragment>
      ))}
    </ItemGroup>
  ),
}
