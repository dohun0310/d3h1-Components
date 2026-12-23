import type { Meta, StoryObj } from "@storybook/react-vite"

import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Label",
  component: Label,
  args: {
    children: "이메일",
  },
} satisfies Meta<typeof Label>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithInput: Story = {
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label {...args} htmlFor="resume-email">
        이메일
      </Label>
      <Input id="resume-email" type="email" placeholder="name@example.com" />
    </div>
  ),
}

export const WithCheckbox: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id="free-friday" defaultChecked />
      <Label {...args} htmlFor="free-friday">
        금요일은 공강으로 비우기
      </Label>
    </div>
  ),
}

export const Disabled: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Checkbox id="night-class" disabled />
      <Label {...args} htmlFor="night-class">
        야간 수업 포함하기
      </Label>
    </div>
  ),
}
