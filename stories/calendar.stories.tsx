import type { Meta, StoryObj } from "@storybook/react-vite"
import { ko } from "react-day-picker/locale"

import { Calendar } from "@/components/ui/calendar"

const meta = {
  title: "Components/Calendar",
  component: Calendar,
  args: {
    locale: ko,
    className: "rounded-lg border",
  },
  argTypes: {
    captionLayout: {
      control: "select",
      options: ["label", "dropdown", "dropdown-months", "dropdown-years"],
    },
    buttonVariant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    locale: {
      control: false,
    },
  },
} satisfies Meta<typeof Calendar>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    mode: "single",
  },
}

export const Range: Story = {
  args: {
    mode: "range",
    numberOfMonths: 2,
    defaultMonth: new Date(2026, 2),
    selected: {
      from: new Date(2026, 2, 3),
      to: new Date(2026, 2, 9),
    },
  },
}

export const Dropdown: Story = {
  args: {
    mode: "single",
    captionLayout: "dropdown",
    startMonth: new Date(2020, 0),
    endMonth: new Date(2030, 11),
  },
}

export const WeekNumbers: Story = {
  args: {
    mode: "single",
    showWeekNumber: true,
  },
}
