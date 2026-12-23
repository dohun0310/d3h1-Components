import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { SendIcon } from "lucide-react"

import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Message, MessageContent } from "@/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller"

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  text: string
}

const conversation: ChatMessage[] = [
  { id: "1", role: "user", text: "다음 학기 시간표 짜는 것 좀 도와줘." },
  {
    id: "2",
    role: "assistant",
    text: "좋아요. 꼭 들어야 하는 전공 과목부터 알려 주세요.",
  },
  {
    id: "3",
    role: "user",
    text: "자료구조, 운영체제, 데이터베이스는 꼭 들어야 해.",
  },
  {
    id: "4",
    role: "assistant",
    text: "세 과목 모두 개설돼 있어요. 운영체제는 분반이 두 개라 시간을 고를 수 있어요.",
  },
  { id: "5", role: "user", text: "월요일 오전 수업은 피하고 싶어." },
  {
    id: "6",
    role: "assistant",
    text: "그럼 월요일 오전 분반은 빼고, 운영체제는 화요일 4~5교시 분반으로 넣을게요.",
  },
  { id: "7", role: "user", text: "교양도 하나 넣어 줘. 2학점짜리면 좋겠어." },
  {
    id: "8",
    role: "assistant",
    text: "금요일 3~4교시 ‘글쓰기와 표현’이 2학점이에요. 강의실은 인문관 105호예요.",
  },
  { id: "9", role: "user", text: "좋아. 그럼 지금 몇 학점이야?" },
  {
    id: "10",
    role: "assistant",
    text: "전공 9학점에 교양 2학점을 더해 11학점이에요. 15학점까지 4학점 남았어요.",
  },
  { id: "11", role: "user", text: "남은 학점은 전공 선택으로 채워 줘." },
  {
    id: "12",
    role: "assistant",
    text: "‘컴퓨터네트워크’ 3학점을 더하면 14학점이에요. 1학점짜리 실습 과목도 찾아볼까요?",
  },
]

const reply =
  "말씀하신 조건을 반영해 시간표를 다시 짰어요. 바뀐 과목은 시간표 화면에서 확인해 주세요."

/**
 * 사용자가 보낸 메시지를 스크롤 기준점으로 삼아
 * 새 질문이 화면 위쪽에 오게 한다.
 */
function ChatMessageItem({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user"

  return (
    <MessageScrollerItem messageId={message.id} scrollAnchor={isUser}>
      <Message align={isUser ? "end" : "start"}>
        <MessageContent>
          <Bubble variant={isUser ? "default" : "muted"}>
            <BubbleContent>{message.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  )
}

function ChatDemo() {
  const [messages, setMessages] = React.useState(conversation.slice(0, 4))
  const [draft, setDraft] = React.useState("")

  return (
    <MessageScrollerProvider autoScroll>
      <div className="flex h-112 w-96 flex-col overflow-hidden rounded-xl border">
        <MessageScroller className="min-h-0 flex-1">
          <MessageScrollerViewport aria-label="대화 내용">
            <MessageScrollerContent className="gap-4 p-4">
              {messages.map((message) => (
                <ChatMessageItem key={message.id} message={message} />
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
        <form
          className="flex gap-2 border-t p-3"
          onSubmit={(event) => {
            event.preventDefault()
            const text = draft.trim()
            if (!text) return
            setMessages((current) => [
              ...current,
              { id: `${current.length + 1}`, role: "user", text },
              { id: `${current.length + 2}`, role: "assistant", text: reply },
            ])
            setDraft("")
          }}
        >
          <Input
            aria-label="메시지"
            placeholder="메시지를 입력하세요"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <Button type="submit" size="icon" aria-label="보내기">
            <SendIcon />
          </Button>
        </form>
      </div>
    </MessageScrollerProvider>
  )
}

const meta = {
  title: "Components/MessageScroller",
  component: MessageScroller,
} satisfies Meta<typeof MessageScroller>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <MessageScrollerProvider>
      <div className="h-96 w-96 overflow-hidden rounded-xl border">
        <MessageScroller {...args}>
          <MessageScrollerViewport aria-label="대화 내용">
            <MessageScrollerContent className="gap-4 p-4">
              {conversation.map((message) => (
                <ChatMessageItem key={message.id} message={message} />
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </div>
    </MessageScrollerProvider>
  ),
}

export const StartPosition: Story = {
  render: (args) => (
    <MessageScrollerProvider defaultScrollPosition="start">
      <div className="h-96 w-96 overflow-hidden rounded-xl border">
        <MessageScroller {...args}>
          <MessageScrollerViewport aria-label="대화 내용">
            <MessageScrollerContent className="gap-4 p-4">
              {conversation.map((message) => (
                <ChatMessageItem key={message.id} message={message} />
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="start" />
          <MessageScrollerButton />
        </MessageScroller>
      </div>
    </MessageScrollerProvider>
  ),
}

export const Interactive: Story = {
  render: () => <ChatDemo />,
}
