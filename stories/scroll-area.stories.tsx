import type { Meta, StoryObj } from "@storybook/react-vite"

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const courses = [
  "자료구조",
  "운영체제",
  "데이터베이스",
  "컴퓨터네트워크",
  "알고리즘",
  "웹프로그래밍",
  "모바일프로그래밍",
  "소프트웨어공학",
  "객체지향프로그래밍",
  "컴퓨터구조",
  "이산수학",
  "선형대수",
  "확률과통계",
  "인공지능",
  "머신러닝",
  "정보보안",
  "클라우드컴퓨팅",
  "리눅스시스템",
  "컴파일러",
  "캡스톤디자인",
  "대학글쓰기",
  "영어회화",
  "진로설계",
  "창업과혁신",
]

const posts = [
  { title: "Next.js로 블로그 다시 만들기", category: "개발" },
  { title: "LCP를 개선한 방법", category: "개발" },
  { title: "Unreal Fest 2023 Seoul 후기", category: "후기" },
  { title: "애플 강남 방문기", category: "후기" },
  { title: "2025년 회고", category: "잡담" },
  { title: "결국 셀프 호스팅을 하게 됐다", category: "잡담" },
]

const meta = {
  title: "Components/ScrollArea",
  component: ScrollArea,
  args: {
    className: "h-72 w-56 rounded-md border",
  },
  render: (args) => (
    <ScrollArea {...args}>
      <div className="p-4">
        <h4 className="mb-4 text-sm leading-none font-medium">개설 강좌</h4>
        {courses.map((course) => (
          <div key={course}>
            <div className="text-sm">{course}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
} satisfies Meta<typeof ScrollArea>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Horizontal: Story = {
  args: {
    className: "w-96 rounded-md border whitespace-nowrap",
  },
  render: (args) => (
    <ScrollArea {...args}>
      <div className="flex w-max gap-4 p-4">
        {posts.map((post) => (
          <figure key={post.title} className="shrink-0">
            <div className="flex h-28 w-44 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
              {post.category}
            </div>
            <figcaption className="pt-2 text-xs text-muted-foreground">
              {post.title}
            </figcaption>
          </figure>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  ),
}
