import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  args: {
    type: "single",
  },
  render: (args) => (
    <Accordion {...args} className="w-96">
      <AccordionItem value="build">
        <AccordionTrigger>시간표는 어떻게 만드나요?</AccordionTrigger>
        <AccordionContent>
          듣고 싶은 강좌를 장바구니에 담으면 시간이 겹치지 않는 조합을 모두 찾아
          줍니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="credits">
        <AccordionTrigger>학점 범위를 정할 수 있나요?</AccordionTrigger>
        <AccordionContent>
          조건에서 최소 학점과 최대 학점을 정하면 그 범위에 맞는 시간표만 보여
          줍니다.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="save">
        <AccordionTrigger>만든 시간표는 어디에서 다시 보나요?</AccordionTrigger>
        <AccordionContent>
          저장한 시간표는 내 시간표 화면에서 언제든 다시 볼 수 있습니다.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
} satisfies Meta<typeof Accordion>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    collapsible: true,
  },
}

export const Multiple: Story = {
  args: {
    type: "multiple",
    defaultValue: ["build", "credits"],
  },
}

export const Disabled: Story = {
  args: {
    defaultValue: "build",
    disabled: true,
  },
}
