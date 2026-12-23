import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import {
  ArchiveIcon,
  CalendarDaysIcon,
  FileTextIcon,
  FolderIcon,
  NotebookPenIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  TagIcon,
  WandSparklesIcon,
} from "lucide-react"

import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"

const categories = ["개발", "일상", "회고"]

const timetableItems = [
  { title: "내 시간표", icon: CalendarDaysIcon },
  { title: "과목 검색", icon: SearchIcon },
  { title: "시간표 만들기", icon: WandSparklesIcon },
]

const posts = [
  { category: "개발", title: "Tailwind CSS v4로 옮긴 기록" },
  { category: "개발", title: "시간표 마법사를 만든 이유" },
  { category: "회고", title: "2026년 상반기 회고" },
]

function BlogSidebar(props: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <a href="#">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                  <NotebookPenIcon className="size-4" />
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium">d3h1</span>
                  <span className="truncate text-xs">블로그와 시간표</span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>블로그</SidebarGroupLabel>
          <SidebarGroupAction title="새 글 쓰기">
            <PlusIcon />
            <span className="sr-only">새 글 쓰기</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive tooltip="전체 글">
                  <a href="#">
                    <FileTextIcon />
                    <span>전체 글</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="카테고리">
                  <a href="#">
                    <FolderIcon />
                    <span>카테고리</span>
                  </a>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  {categories.map((category) => (
                    <SidebarMenuSubItem key={category}>
                      <SidebarMenuSubButton href="#">
                        <span>{category}</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="태그">
                  <a href="#">
                    <TagIcon />
                    <span>태그</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="임시 저장">
                  <a href="#">
                    <ArchiveIcon />
                    <span>임시 저장</span>
                  </a>
                </SidebarMenuButton>
                <SidebarMenuBadge>3</SidebarMenuBadge>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>시간표 마법사</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {timetableItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild tooltip={item.title}>
                    <a href="#">
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="설정">
              <a href="#">
                <SettingsIcon />
                <span>설정</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

function BlogInset() {
  return (
    <SidebarInset>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mr-2 data-[orientation=vertical]:h-4"
        />
        <h1 className="text-sm font-medium">전체 글</h1>
      </header>
      <div className="grid gap-4 p-4 md:grid-cols-3">
        {posts.map((post) => (
          <article key={post.title} className="rounded-xl border p-4">
            <p className="text-xs text-muted-foreground">{post.category}</p>
            <h2 className="mt-1 font-medium">{post.title}</h2>
          </article>
        ))}
      </div>
    </SidebarInset>
  )
}

const meta = {
  title: "Components/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
  },
  args: {
    side: "left",
    variant: "sidebar",
    collapsible: "offcanvas",
  },
  argTypes: {
    side: {
      control: "select",
      options: ["left", "right"],
    },
    variant: {
      control: "select",
      options: ["sidebar", "floating", "inset"],
    },
    collapsible: {
      control: "select",
      options: ["offcanvas", "icon", "none"],
    },
  },
  // 오른쪽 사이드바는 본문 뒤에 두어야 본문 자리가 바르게 잡힘
  render: (args) => (
    <SidebarProvider>
      {args.side !== "right" && <BlogSidebar {...args} />}
      <BlogInset />
      {args.side === "right" && <BlogSidebar {...args} />}
    </SidebarProvider>
  ),
} satisfies Meta<typeof Sidebar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Floating: Story = {
  args: {
    variant: "floating",
  },
}

export const Inset: Story = {
  args: {
    variant: "inset",
  },
}

export const CollapsibleIcon: Story = {
  args: {
    collapsible: "icon",
  },
}

export const Right: Story = {
  args: {
    side: "right",
  },
}
