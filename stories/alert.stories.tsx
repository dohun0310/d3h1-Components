import type { Meta, StoryObj } from "@storybook/react-vite"
import { CircleAlertIcon, InfoIcon, TriangleAlertIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

const meta = {
  title: "Components/Alert",
  component: Alert,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "warning"],
    },
  },
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Alert {...args}>
        <InfoIcon />
        <AlertTitle>새 글을 발행했습니다</AlertTitle>
        <AlertDescription>
          ‘Next.js로 블로그 옮기기’ 글이 개발 카테고리에 올라갔습니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
}

export const Destructive: Story = {
  args: {
    variant: "destructive",
  },
  render: (args) => (
    <div className="w-96">
      <Alert {...args}>
        <CircleAlertIcon />
        <AlertTitle>시간표를 만들 수 없습니다</AlertTitle>
        <AlertDescription>
          <p>강의 시간이 겹치는 과목이 있습니다.</p>
          <ul className="list-inside list-disc">
            <li>자료구조 (월 2~3교시)</li>
            <li>운영체제 (월 3~4교시)</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  ),
}

export const Warning: Story = {
  args: {
    variant: "warning",
  },
  render: (args) => (
    <div className="w-96">
      <Alert {...args}>
        <TriangleAlertIcon />
        <AlertTitle>학점이 부족합니다</AlertTitle>
        <AlertDescription>
          지금 담은 과목은 12학점입니다. 15학점 이상 담아야 수강 신청을 할 수
          있습니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
}

export const WithoutIcon: Story = {
  render: (args) => (
    <div className="w-96">
      <Alert {...args}>
        <AlertTitle>임시 저장했습니다</AlertTitle>
        <AlertDescription>
          작성 중인 글은 30일 동안 보관됩니다.
        </AlertDescription>
      </Alert>
    </div>
  ),
}
