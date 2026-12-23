import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const meta = {
  title: "Components/ButtonGroup",
  component: ButtonGroup,
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof ButtonGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    "aria-label": "글 이동",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">
        <ArrowLeftIcon />
        이전 글
      </Button>
      <Button variant="outline">목록</Button>
      <Button variant="outline">
        다음 글
        <ArrowRightIcon />
      </Button>
    </ButtonGroup>
  ),
}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    "aria-label": "프로젝트 순서",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline" size="icon" aria-label="위로 이동">
        <ChevronUpIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="아래로 이동">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
}

export const WithText: Story = {
  render: (args) => (
    <ButtonGroup {...args} className="w-80">
      <ButtonGroupText asChild>
        <Label htmlFor="github-username">github.com/</Label>
      </ButtonGroupText>
      <Input id="github-username" placeholder="사용자 이름" />
    </ButtonGroup>
  ),
}

export const WithSeparator: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="secondary">글 발행</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary" size="icon" aria-label="발행 옵션">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  ),
}

export const Nested: Story = {
  args: {
    "aria-label": "시간표 조합",
  },
  render: (args) => (
    <ButtonGroup {...args}>
      <ButtonGroup>
        <Button variant="outline" size="sm">
          1
        </Button>
        <Button variant="outline" size="sm">
          2
        </Button>
        <Button variant="outline" size="sm">
          3
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon-sm" aria-label="이전 조합">
          <ArrowLeftIcon />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="다음 조합">
          <ArrowRightIcon />
        </Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
}
