import type { Meta, StoryObj } from "@storybook/react-vite"

import { DirectionProvider, useDirection } from "@/components/ui/direction"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function CurrentDirection() {
  const direction = useDirection()

  return (
    <p className="text-sm text-muted-foreground">
      현재 방향: {direction === "rtl" ? "오른쪽에서 왼쪽" : "왼쪽에서 오른쪽"}
    </p>
  )
}

const days = [
  { value: "mon", label: "월요일" },
  { value: "wed", label: "수요일" },
  { value: "fri", label: "금요일" },
]

const meta = {
  title: "Components/Direction",
  component: DirectionProvider,
  args: {
    dir: "rtl",
  },
  argTypes: {
    dir: {
      control: "select",
      options: ["ltr", "rtl"],
    },
  },
  // DirectionProvider는 Radix 컴포넌트에만 방향을 전하므로
  // 일반 요소의 흐름은 dir 속성으로 맞춤
  render: (args) => (
    <DirectionProvider {...args}>
      <div dir={args.dir} className="grid w-80 gap-6">
        <CurrentDirection />
        <Tabs defaultValue="timetable">
          <TabsList>
            <TabsTrigger value="timetable">시간표</TabsTrigger>
            <TabsTrigger value="courses">과목</TabsTrigger>
            <TabsTrigger value="credits">학점</TabsTrigger>
          </TabsList>
          <TabsContent value="timetable" className="text-sm">
            이번 학기 시간표를 확인합니다
          </TabsContent>
          <TabsContent value="courses" className="text-sm">
            담아 둔 과목 6개를 봅니다
          </TabsContent>
          <TabsContent value="credits" className="text-sm">
            지금까지 18학점을 담았습니다
          </TabsContent>
        </Tabs>
        <div className="grid gap-3">
          <p className="text-sm font-medium">목표 학점</p>
          <Slider aria-label="목표 학점" defaultValue={[18]} min={12} max={21} />
        </div>
        <div className="grid gap-3">
          <p className="text-sm font-medium">공강 요일</p>
          <RadioGroup aria-label="공강 요일" defaultValue="fri">
            {days.map((day) => (
              <div key={day.value} className="flex items-center gap-3">
                <RadioGroupItem value={day.value} id={`day-off-${day.value}`} />
                <Label htmlFor={`day-off-${day.value}`}>{day.label}</Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </DirectionProvider>
  ),
} satisfies Meta<typeof DirectionProvider>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LeftToRight: Story = {
  args: {
    dir: "ltr",
  },
}
