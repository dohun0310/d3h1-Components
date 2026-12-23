import type { Meta, StoryObj } from "@storybook/react-vite"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const sections = [
  {
    value: "experience",
    label: "경력",
    content:
      "교내 과동아리 마모키에서 리드이자 프론트엔드 파트 임원으로 활동했습니다.",
  },
  {
    value: "projects",
    label: "프로젝트",
    content:
      "신한대학교 시간표 마법사와 d3h1 Blog를 기획부터 배포까지 직접 만들었습니다.",
  },
  {
    value: "skills",
    label: "기술",
    content: "TypeScript, React, Next.js로 개발하고 Git과 Figma로 협업합니다.",
  },
]

function ResumeTabsContent() {
  return sections.map((section) => (
    <TabsContent
      key={section.value}
      value={section.value}
      className="rounded-md border p-4 text-sm"
    >
      {section.content}
    </TabsContent>
  ))
}

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: {
    defaultValue: "experience",
    className: "w-96",
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        {sections.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <ResumeTabsContent />
    </Tabs>
  ),
} satisfies Meta<typeof Tabs>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Line: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="line">
        {sections.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <ResumeTabsContent />
    </Tabs>
  ),
}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
}

export const Disabled: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList>
        {sections.map((section) => (
          <TabsTrigger key={section.value} value={section.value}>
            {section.label}
          </TabsTrigger>
        ))}
        <TabsTrigger value="awards" disabled>
          수상
        </TabsTrigger>
      </TabsList>
      <ResumeTabsContent />
    </Tabs>
  ),
}
