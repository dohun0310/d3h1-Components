import type { Meta, StoryObj } from "@storybook/react-vite"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const weekdays = ["월", "화", "수", "목", "금"]

const weekdayItems = weekdays.map((day) => (
  <ToggleGroupItem key={day} value={day} aria-label={`${day}요일`}>
    {day}
  </ToggleGroupItem>
))

const meta = {
  title: "Components/ToggleGroup",
  component: ToggleGroup,
  args: {
    type: "multiple",
    defaultValue: ["월", "수"],
    "aria-label": "요일 선택",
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
  render: (args) => <ToggleGroup {...args}>{weekdayItems}</ToggleGroup>,
} satisfies Meta<typeof ToggleGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Single: Story = {
  args: {
    type: "single",
    defaultValue: "수",
    "aria-label": "공강일",
  },
}

export const Outline: Story = {
  args: {
    variant: "outline",
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col items-start gap-4">
      <ToggleGroup {...args} size="sm">
        {weekdayItems}
      </ToggleGroup>
      <ToggleGroup {...args}>{weekdayItems}</ToggleGroup>
      <ToggleGroup {...args} size="lg">
        {weekdayItems}
      </ToggleGroup>
    </div>
  ),
}

export const WithSpacing: Story = {
  args: {
    variant: "outline",
    spacing: 2,
  },
}
