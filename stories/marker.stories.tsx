import type { Meta, StoryObj } from "@storybook/react-vite"
import { HistoryIcon, SparklesIcon } from "lucide-react"

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"

const meta = {
  title: "Components/Marker",
  component: Marker,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "separator", "border"],
    },
  },
} satisfies Meta<typeof Marker>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Marker {...args}>
        <MarkerIcon>
          <SparklesIcon />
        </MarkerIcon>
        <MarkerContent>시간표 마법사가 대화에 참여했습니다</MarkerContent>
      </Marker>
    </div>
  ),
}

export const Separator: Story = {
  args: {
    variant: "separator",
  },
  render: (args) => (
    <div className="w-96">
      <Marker {...args}>
        <MarkerContent>2026년 12월 23일 수요일</MarkerContent>
      </Marker>
    </div>
  ),
}

export const Border: Story = {
  args: {
    variant: "border",
  },
  render: (args) => (
    <div className="w-96">
      <Marker {...args}>
        <MarkerIcon>
          <HistoryIcon />
        </MarkerIcon>
        <MarkerContent>이전 대화</MarkerContent>
      </Marker>
    </div>
  ),
}

export const AsLink: Story = {
  render: (args) => (
    <div className="w-96">
      <Marker {...args} asChild>
        <a href="#">
          <MarkerIcon>
            <HistoryIcon />
          </MarkerIcon>
          <MarkerContent>이전 대화 12개 더 보기</MarkerContent>
        </a>
      </Marker>
    </div>
  ),
}
