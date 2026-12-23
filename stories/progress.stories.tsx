import type { Meta, StoryObj } from "@storybook/react-vite"

import { Progress } from "@/components/ui/progress"

const meta = {
  title: "Components/Progress",
  component: Progress,
  args: {
    value: 60,
    className: "w-80",
    "aria-label": "강좌 수집 진행률",
  },
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
    },
  },
} satisfies Meta<typeof Progress>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithLabel: Story = {
  args: {
    value: 75,
    "aria-label": "시간표 조합 생성",
  },
  render: (args) => (
    <div className="flex w-80 flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">시간표 조합 생성</span>
        <span className="text-muted-foreground tabular-nums">
          {args.value ?? 0}%
        </span>
      </div>
      <Progress {...args} />
    </div>
  ),
}
