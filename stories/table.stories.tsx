import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const courses = [
  {
    id: "data-structures",
    name: "자료구조",
    professor: "김민준",
    room: "공학관 301",
    time: "월 2~3교시, 수 2교시",
    credits: 3,
  },
  {
    id: "operating-systems",
    name: "운영체제",
    professor: "이서연",
    room: "공학관 405",
    time: "화 4~5교시, 목 4교시",
    credits: 3,
  },
  {
    id: "databases",
    name: "데이터베이스",
    professor: "박지훈",
    room: "공학관 210",
    time: "월 6~7교시, 수 6교시",
    credits: 3,
  },
  {
    id: "computer-networks",
    name: "컴퓨터네트워크",
    professor: "최유진",
    room: "정보관 502",
    time: "화 1~2교시, 목 1교시",
    credits: 3,
  },
  {
    id: "writing",
    name: "글쓰기와 표현",
    professor: "정하은",
    room: "인문관 105",
    time: "금 3~4교시",
    credits: 2,
  },
]

const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

function SelectableTableDemo() {
  const [selected, setSelected] = React.useState<string[]>([
    "data-structures",
    "operating-systems",
  ])
  const selectedCredits = courses
    .filter((course) => selected.includes(course.id))
    .reduce((sum, course) => sum + course.credits, 0)
  const allChecked =
    selected.length === courses.length
      ? true
      : selected.length > 0
        ? "indeterminate"
        : false

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-10">
            <Checkbox
              aria-label="모든 과목 선택"
              checked={allChecked}
              onCheckedChange={(checked) =>
                setSelected(
                  checked === true ? courses.map((course) => course.id) : []
                )
              }
            />
          </TableHead>
          <TableHead>과목</TableHead>
          <TableHead>교수</TableHead>
          <TableHead>요일과 교시</TableHead>
          <TableHead className="text-right">학점</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map((course) => {
          const isSelected = selected.includes(course.id)

          return (
            <TableRow
              key={course.id}
              data-state={isSelected ? "selected" : undefined}
            >
              <TableCell>
                <Checkbox
                  aria-label={`${course.name} 선택`}
                  checked={isSelected}
                  onCheckedChange={(checked) =>
                    setSelected((current) =>
                      checked === true
                        ? [...current, course.id]
                        : current.filter((id) => id !== course.id)
                    )
                  }
                />
              </TableCell>
              <TableCell className="font-medium">{course.name}</TableCell>
              <TableCell>{course.professor}</TableCell>
              <TableCell>{course.time}</TableCell>
              <TableCell className="text-right">{course.credits}</TableCell>
            </TableRow>
          )
        })}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={4}>선택한 과목 {selected.length}개</TableCell>
          <TableCell className="text-right">{selectedCredits}학점</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}

const meta = {
  title: "Components/Table",
  component: Table,
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof Table>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Table {...args}>
      <TableCaption>2027학년도 1학기 수강 신청 과목</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>과목</TableHead>
          <TableHead>교수</TableHead>
          <TableHead>강의실</TableHead>
          <TableHead>요일과 교시</TableHead>
          <TableHead className="text-right">학점</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map((course) => (
          <TableRow key={course.id}>
            <TableCell className="font-medium">{course.name}</TableCell>
            <TableCell>{course.professor}</TableCell>
            <TableCell>{course.room}</TableCell>
            <TableCell>{course.time}</TableCell>
            <TableCell className="text-right">{course.credits}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={4}>합계</TableCell>
          <TableCell className="text-right">{totalCredits}학점</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
}

export const WithSelection: Story = {
  render: () => <SelectableTableDemo />,
}
