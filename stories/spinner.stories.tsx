import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

const meta = {
  title: "Components/Spinner",
  component: Spinner,
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-4">
      <Spinner {...args} className="size-3" />
      <Spinner {...args} />
      <Spinner {...args} className="size-6" />
      <Spinner {...args} className="size-8" />
    </div>
  ),
}

export const InButton: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Button disabled>
        <Spinner {...args} />
        저장 중
      </Button>
      <Button variant="outline" disabled>
        <Spinner {...args} />
        불러오는 중
      </Button>
    </div>
  ),
}

export const WithText: Story = {
  render: (args) => (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Spinner {...args} />
      시간표 조합을 찾고 있습니다
    </div>
  ),
}
