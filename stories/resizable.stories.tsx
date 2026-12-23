import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"

const meta = {
  title: "Components/Resizable",
  component: ResizablePanelGroup,
  parameters: {
    layout: "padded",
  },
  args: {
    orientation: "horizontal",
    className: "max-w-md rounded-lg border",
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
  render: (args) => (
    <ResizablePanelGroup {...args}>
      <ResizablePanel defaultSize="40%" minSize="25%">
        <div className="flex h-48 items-center justify-center p-6">
          <span className="text-sm font-medium">강좌 목록</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="60%" minSize="25%">
        <div className="flex h-48 items-center justify-center p-6">
          <span className="text-sm font-medium">시간표</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
} satisfies Meta<typeof ResizablePanelGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    className: "min-h-64 max-w-md rounded-lg border",
  },
  render: (args) => (
    <ResizablePanelGroup {...args}>
      <ResizablePanel defaultSize="30%" minSize="20%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium">검색 조건</span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize="70%" minSize="20%">
        <div className="flex h-full items-center justify-center p-6">
          <span className="text-sm font-medium">검색 결과</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}

export const WithHandle: Story = {
  render: (args) => (
    <ResizablePanelGroup {...args}>
      <ResizablePanel defaultSize="30%" minSize="20%">
        <div className="flex h-48 items-center justify-center p-6">
          <span className="text-sm font-medium">목차</span>
        </div>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="70%" minSize="40%">
        <div className="flex h-48 items-center justify-center p-6">
          <span className="text-sm font-medium">본문</span>
        </div>
      </ResizablePanel>
    </ResizablePanelGroup>
  ),
}
