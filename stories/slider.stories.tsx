import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import { Slider } from "@/components/ui/slider"

const meta = {
  title: "Components/Slider",
  component: Slider,
  args: {
    "aria-label": "음량",
    defaultValue: [50],
    max: 100,
    step: 1,
  },
  render: (args) => (
    <div className="w-64">
      <Slider {...args} />
    </div>
  ),
} satisfies Meta<typeof Slider>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

function PeriodRangeDemo() {
  const [periods, setPeriods] = React.useState([2, 7])

  return (
    <div className="grid w-64 gap-3">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">수업 교시</span>
        <span className="text-muted-foreground">
          {periods[0]}교시부터 {periods[1]}교시까지
        </span>
      </div>
      <Slider value={periods} onValueChange={setPeriods} min={1} max={9} />
    </div>
  )
}

export const Range: Story = {
  render: () => <PeriodRangeDemo />,
}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
