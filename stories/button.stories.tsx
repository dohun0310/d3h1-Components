import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRightIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

const meta = {
  title: "Components/Button",
  component: Button,
  args: {
    children: "저장",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive", "outline", "secondary", "ghost", "link"],
    },
    size: {
      control: "select",
      options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"],
    },
  },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Button {...args}>기본</Button>
      <Button {...args} variant="secondary">
        보조
      </Button>
      <Button {...args} variant="outline">
        외곽선
      </Button>
      <Button {...args} variant="ghost">
        고스트
      </Button>
      <Button {...args} variant="destructive">
        삭제
      </Button>
      <Button {...args} variant="link">
        링크
      </Button>
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-wrap items-center gap-2">
      <Button {...args} size="xs">
        아주 작게
      </Button>
      <Button {...args} size="sm">
        작게
      </Button>
      <Button {...args}>기본</Button>
      <Button {...args} size="lg">
        크게
      </Button>
      <Button {...args} size="icon" aria-label="추가">
        <PlusIcon />
      </Button>
    </div>
  ),
}

export const WithIcon: Story = {
  args: {
    children: (
      <>
        다음 <ArrowRightIcon />
      </>
    ),
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
