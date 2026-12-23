import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Bubble,
  BubbleContent,
  BubbleGroup,
  BubbleReactions,
} from "@/components/ui/bubble"

const meta = {
  title: "Components/Bubble",
  component: Bubble,
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "muted",
        "tinted",
        "outline",
        "ghost",
        "destructive",
      ],
    },
    align: {
      control: "select",
      options: ["start", "end"],
    },
  },
} satisfies Meta<typeof Bubble>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="flex w-96 flex-col">
      <Bubble {...args}>
        <BubbleContent>이번 학기 시간표, 같이 짜 볼까요?</BubbleContent>
      </Bubble>
    </div>
  ),
}

export const Variants: Story = {
  render: (args) => (
    <BubbleGroup className="w-96">
      <Bubble {...args}>
        <BubbleContent>기본 말풍선</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="secondary">
        <BubbleContent>보조 말풍선</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>흐린 말풍선</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="tinted">
        <BubbleContent>옅은 색 말풍선</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="outline">
        <BubbleContent>외곽선 말풍선</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="ghost">
        <BubbleContent>배경 없는 말풍선</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="destructive">
        <BubbleContent>메시지를 보내지 못했습니다.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}

export const Conversation: Story = {
  render: (args) => (
    <BubbleGroup className="w-96">
      <Bubble {...args} align="end">
        <BubbleContent>월요일 오전 수업 없이 15학점으로 짜 줘.</BubbleContent>
      </Bubble>
      <Bubble {...args} variant="muted">
        <BubbleContent>
          조건에 맞는 시간표를 3개 찾았어요. 첫 번째 안은 화요일과 목요일에
          전공 수업이 몰려 있어요.
        </BubbleContent>
      </Bubble>
      <Bubble {...args} align="end">
        <BubbleContent>좋아요, 첫 번째 안으로 할게요.</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}

export const WithReactions: Story = {
  render: (args) => (
    <BubbleGroup className="w-96 gap-6">
      <Bubble {...args} variant="muted">
        <BubbleContent>
          첫 번째 안으로 저장했어요. 수강 신청 전날 다시 알려 드릴게요.
        </BubbleContent>
        <BubbleReactions>👍</BubbleReactions>
      </Bubble>
      <Bubble {...args} align="end">
        <BubbleContent>고마워요! 덕분에 금요일 공강이 생겼어요.</BubbleContent>
        <BubbleReactions align="start">❤️</BubbleReactions>
      </Bubble>
    </BubbleGroup>
  ),
}

export const AsButton: Story = {
  args: {
    variant: "outline",
  },
  render: (args) => (
    <BubbleGroup className="w-96">
      <Bubble {...args}>
        <BubbleContent asChild>
          <button type="button">공강 요일 바꾸기</button>
        </BubbleContent>
      </Bubble>
      <Bubble {...args}>
        <BubbleContent asChild>
          <button type="button">1교시 빼고 다시 짜기</button>
        </BubbleContent>
      </Bubble>
      <Bubble {...args}>
        <BubbleContent asChild>
          <button type="button">교양 과목 추천받기</button>
        </BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}
