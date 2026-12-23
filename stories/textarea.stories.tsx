import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  args: {
    id: "introduction",
    placeholder: "어떤 개발자인지 짧게 소개해주세요.",
  },
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor={args.id}>자기소개</Label>
      <Textarea {...args} />
    </div>
  ),
} satisfies Meta<typeof Textarea>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const Invalid: Story = {
  args: {
    defaultValue: "안녕하세요.",
    "aria-invalid": true,
    "aria-describedby": "introduction-error",
  },
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor={args.id}>자기소개</Label>
      <Textarea {...args} />
      <p id="introduction-error" className="text-sm text-destructive">
        자기소개는 20자 이상 적어주세요.
      </p>
    </div>
  ),
}
