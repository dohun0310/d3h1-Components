import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import { Label } from "@/components/ui/label"
import { TimePicker } from "@/components/ui/time-picker"

const meta = {
  title: "Components/TimePicker",
  component: TimePicker,
  args: {
    "aria-label": "수업 시작 시각",
    placeholder: "시각 선택",
    minuteStep: 5,
  },
} satisfies Meta<typeof TimePicker>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithValue: Story = {
  args: {
    "aria-label": "1교시 시작 시각",
    defaultValue: "09:00",
  },
}

export const TenMinuteStep: Story = {
  args: {
    "aria-label": "점심 시간",
    defaultValue: "12:30",
    minuteStep: 10,
  },
}

export const Disabled: Story = {
  args: {
    "aria-label": "마감된 수강 신청 시각",
    defaultValue: "18:00",
    disabled: true,
  },
}

export const Invalid: Story = {
  args: {
    "aria-label": "종료 시각",
    defaultValue: "08:00",
    "aria-invalid": true,
  },
}

function TimeRangeDemo(args: React.ComponentProps<typeof TimePicker>) {
  const [startAfter, setStartAfter] = React.useState("10:00")
  const [endBefore, setEndBefore] = React.useState("")

  return (
    <div className="grid w-72 gap-4">
      <div className="grid gap-2">
        <Label htmlFor="time-start-after">시작 시각 이후</Label>
        <TimePicker
          {...args}
          id="time-start-after"
          aria-label={undefined}
          value={startAfter}
          onValueChange={setStartAfter}
          className="w-full"
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="time-end-before">종료 시각 이전</Label>
        <TimePicker
          {...args}
          id="time-end-before"
          aria-label={undefined}
          value={endBefore}
          onValueChange={setEndBefore}
          className="w-full"
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {startAfter ? `${startAfter} 이후에 시작` : "시작 시각 제한 없음"},{" "}
        {endBefore ? `${endBefore} 이전에 끝나는 강좌` : "종료 시각 제한 없음"}
      </p>
    </div>
  )
}

export const TimeRange: Story = {
  render: (args) => <TimeRangeDemo {...args} />,
}
