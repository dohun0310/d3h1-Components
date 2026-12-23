import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import { Toggle } from "@/components/ui/toggle"

const weekdays = ["월", "화", "수", "목", "금"]

function WeekdayToggleDemo({ variant, size }: React.ComponentProps<typeof Toggle>) {
  const [days, setDays] = React.useState(["월", "수"])
  const selectedDays = weekdays.filter((day) => days.includes(day))

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2">
        {weekdays.map((day) => (
          <Toggle
            key={day}
            variant={variant}
            size={size}
            aria-label={`${day}요일`}
            pressed={days.includes(day)}
            onPressedChange={(pressed) =>
              setDays((current) =>
                pressed
                  ? [...current, day]
                  : current.filter((value) => value !== day)
              )
            }
          >
            {day}
          </Toggle>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        {selectedDays.length > 0
          ? `수업 요일: ${selectedDays.join(", ")}`
          : "수업을 들을 요일을 하나 이상 고르세요."}
      </p>
    </div>
  )
}

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  args: {
    children: "월",
    "aria-label": "월요일",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg"],
    },
  },
} satisfies Meta<typeof Toggle>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Outline: Story = {
  args: {
    variant: "outline",
  },
}

export const Pressed: Story = {
  args: {
    defaultPressed: true,
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const Weekdays: Story = {
  args: { variant: "outline" },
  parameters: { controls: { include: ["variant", "size"] } },
  render: (args) => <WeekdayToggleDemo {...args} />,
}
