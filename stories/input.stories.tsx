import type { Meta, StoryObj } from "@storybook/react-vite"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/Input",
  component: Input,
  args: {
    placeholder: "글 제목을 입력하세요",
  },
  render: (args) => (
    <div className="w-80">
      <Input aria-label="글 제목" {...args} />
    </div>
  ),
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="post-title">제목</Label>
      <Input {...args} id="post-title" />
      <p className="text-sm text-muted-foreground">
        검색 결과와 링크 미리 보기에 함께 보입니다.
      </p>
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
    type: "email",
    "aria-label": "이메일",
    placeholder: "이메일을 입력하세요",
    defaultValue: "hello@",
    "aria-invalid": true,
  },
}

export const FileInput: Story = {
  args: {
    type: "file",
    placeholder: undefined,
    "aria-label": "첨부 파일",
  },
}
