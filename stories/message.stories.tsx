import type { Meta, StoryObj } from "@storybook/react-vite"
import { FileTextIcon, SparklesIcon } from "lucide-react"

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/bubble"
import { Marker, MarkerContent } from "@/components/ui/marker"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"

const meta = {
  title: "Components/Message",
  component: Message,
  argTypes: {
    align: {
      control: "select",
      options: ["start", "end"],
    },
  },
} satisfies Meta<typeof Message>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <div className="w-96">
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>
              <SparklesIcon className="size-4" />
            </AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>시간표 마법사</MessageHeader>
          <Bubble variant="muted">
            <BubbleContent>
              조건에 맞는 시간표를 3개 찾았어요. 어떤 안부터 볼까요?
            </BubbleContent>
          </Bubble>
          <MessageFooter>오후 3:24</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
}

export const AlignEnd: Story = {
  args: {
    align: "end",
  },
  render: (args) => (
    <div className="w-96">
      <Message {...args}>
        <MessageContent>
          <Bubble>
            <BubbleContent>첫 번째 안부터 보여 줘.</BubbleContent>
          </Bubble>
          <MessageFooter>읽음 · 오후 3:25</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
}

export const GhostBubble: Story = {
  render: (args) => (
    <div className="w-96">
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>
              <SparklesIcon className="size-4" />
            </AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>시간표 마법사</MessageHeader>
          <Bubble variant="ghost">
            <BubbleContent>
              첫 번째 안은 화요일과 목요일에 전공 수업이 몰려 있고 금요일은
              공강이에요. 수업이 가장 많은 날도 4시간을 넘지 않아요.
            </BubbleContent>
          </Bubble>
          <MessageFooter>오후 3:26</MessageFooter>
        </MessageContent>
      </Message>
    </div>
  ),
}

export const Conversation: Story = {
  render: (args) => (
    <MessageGroup className="w-96 gap-4">
      <Marker variant="separator">
        <MarkerContent>오늘</MarkerContent>
      </Marker>
      <Message {...args} align="end">
        <MessageContent>
          <Attachment>
            <AttachmentMedia>
              <FileTextIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>수강편람.pdf</AttachmentTitle>
              <AttachmentDescription>PDF · 2.1MB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
          <Bubble>
            <BubbleContent>이 편람으로 15학점 시간표 짜 줘.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message {...args}>
        <MessageAvatar>
          <Avatar>
            <AvatarFallback>
              <SparklesIcon className="size-4" />
            </AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>시간표 마법사</MessageHeader>
          <BubbleGroup>
            <Bubble variant="muted">
              <BubbleContent>
                수강편람에서 개설 과목 42개를 찾았어요.
              </BubbleContent>
            </Bubble>
            <Bubble variant="muted">
              <BubbleContent>
                강의 시간이 겹치지 않으면서 15학점이 되는 조합은 3개예요.
              </BubbleContent>
            </Bubble>
          </BubbleGroup>
          <MessageFooter>오후 3:24</MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  ),
}
