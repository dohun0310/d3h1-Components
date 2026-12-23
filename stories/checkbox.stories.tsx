import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: {
    id: "required-course",
  },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox {...args} />
      <Label htmlFor={args.id}>필수 과목으로 지정</Label>
    </div>
  ),
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
}

export const WithDescription: Story = {
  args: {
    id: "free-day",
    defaultChecked: true,
  },
  render: (args) => (
    <div className="flex w-80 items-start gap-3">
      <Checkbox {...args} aria-describedby="free-day-description" />
      <div className="grid gap-2">
        <Label htmlFor={args.id}>공강일 우선</Label>
        <p id="free-day-description" className="text-sm text-muted-foreground">
          수업이 없는 요일이 있는 조합을 먼저 보여 줍니다.
        </p>
      </div>
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
  },
}
