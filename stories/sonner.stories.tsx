import type { Meta, StoryObj } from "@storybook/react-vite"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

const meta = {
  title: "Components/Sonner",
  component: Toaster,
  argTypes: {
    position: {
      control: "select",
      options: [
        "top-left",
        "top-center",
        "top-right",
        "bottom-left",
        "bottom-center",
        "bottom-right",
      ],
    },
  },
} satisfies Meta<typeof Toaster>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />
      <Button
        variant="outline"
        onClick={() =>
          toast("새 글을 발행했습니다", {
            description: "Tailwind CSS v4로 옮긴 기록",
          })
        }
      >
        알림 띄우기
      </Button>
    </>
  ),
}

export const Types: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />
      <div className="flex flex-wrap gap-2">
        <Button variant="outline" onClick={() => toast("임시 저장했습니다")}>
          기본
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.success("시간표를 저장했습니다")}
        >
          성공
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.info("수강 신청은 내일 오전 10시에 시작합니다")}
        >
          정보
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.warning("같은 시간에 겹치는 과목이 있습니다")}
        >
          경고
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.error("이력서를 불러오지 못했습니다")}
        >
          오류
        </Button>
      </div>
    </>
  ),
}

export const RichColors: Story = {
  ...Types,
  args: {
    richColors: true,
  },
}

export const WithAction: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />
      <Button
        variant="outline"
        onClick={() =>
          toast("글을 삭제했습니다", {
            description: "휴지통에서 30일 동안 보관합니다.",
            action: {
              label: "되돌리기",
              onClick: () => toast.success("글을 되살렸습니다"),
            },
          })
        }
      >
        글 삭제
      </Button>
    </>
  ),
}

export const WithPromise: Story = {
  render: (args) => (
    <>
      <Toaster {...args} />
      <Button
        variant="outline"
        onClick={() =>
          toast.promise(new Promise((resolve) => setTimeout(resolve, 2000)), {
            loading: "시간표를 만드는 중입니다",
            success: "시간표 3개를 만들었습니다",
            error: "시간표를 만들지 못했습니다",
          })
        }
      >
        시간표 만들기
      </Button>
    </>
  ),
}
