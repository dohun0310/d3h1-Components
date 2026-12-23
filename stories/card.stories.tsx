import type { Meta, StoryObj } from "@storybook/react-vite"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const posts = [
  { title: "Next.js로 블로그 옮기기", date: "12월 20일" },
  { title: "Tailwind CSS v4로 디자인 토큰 정리하기", date: "12월 12일" },
  { title: "React 19에서 달라진 폼 처리", date: "12월 3일" },
]

const meta = {
  title: "Components/Card",
  component: Card,
} satisfies Meta<typeof Card>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Card {...args}>
        <CardHeader>
          <CardTitle>시간표 마법사</CardTitle>
          <CardDescription>
            조건만 고르면 겹치지 않는 시간표를 짜 주는 웹 서비스
          </CardDescription>
          <CardAction>
            <Badge variant="secondary">운영 중</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-sm">
          <p>
            과목, 교수, 강의실, 학점과 요일 조건을 받아 가능한 시간표 조합을
            모두 찾아 줍니다.
          </p>
          <div className="flex flex-wrap gap-1.5">
            <Badge variant="outline">Next.js</Badge>
            <Badge variant="outline">TypeScript</Badge>
            <Badge variant="outline">Tailwind CSS</Badge>
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button size="sm">자세히 보기</Button>
          <Button size="sm" variant="outline">
            GitHub
          </Button>
        </CardFooter>
      </Card>
    </div>
  ),
}

export const WithForm: Story = {
  render: (args) => (
    <div className="w-96">
      <Card {...args}>
        <CardHeader>
          <CardTitle>새 시간표 만들기</CardTitle>
          <CardDescription>
            이름과 목표 학점을 정하면 빈 시간표가 만들어집니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor="timetable-name">시간표 이름</Label>
            <Input id="timetable-name" placeholder="2027학년도 1학기" />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="timetable-credits">목표 학점</Label>
            <Input
              id="timetable-credits"
              type="number"
              min={1}
              max={24}
              defaultValue={18}
            />
          </div>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">취소</Button>
          <Button>만들기</Button>
        </CardFooter>
      </Card>
    </div>
  ),
}

export const WithBorders: Story = {
  render: (args) => (
    <div className="w-96">
      <Card {...args}>
        <CardHeader className="border-b">
          <CardTitle>최근 글</CardTitle>
          <CardDescription>이번 달에 발행한 글</CardDescription>
          <CardAction>
            <Button variant="ghost" size="sm">
              전체 보기
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-3 text-sm">
            {posts.map((post) => (
              <li
                key={post.title}
                className="flex items-center justify-between gap-4"
              >
                <span className="truncate">{post.title}</span>
                <span className="shrink-0 text-muted-foreground">
                  {post.date}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="justify-between border-t">
          <span className="text-sm text-muted-foreground">
            글 {posts.length}개
          </span>
          <Button size="sm">새 글 쓰기</Button>
        </CardFooter>
      </Card>
    </div>
  ),
}
