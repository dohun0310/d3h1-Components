import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "@/components/ui/native-select"

const meta = {
  title: "Components/NativeSelect",
  component: NativeSelect,
  args: { "aria-label": "학기" },
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "default"],
    },
  },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">학기를 고르세요</NativeSelectOption>
      <NativeSelectOption value="2026-1">2026학년도 1학기</NativeSelectOption>
      <NativeSelectOption value="2026-2">2026학년도 2학기</NativeSelectOption>
      <NativeSelectOption value="2027-1">2027학년도 1학기</NativeSelectOption>
    </NativeSelect>
  ),
} satisfies Meta<typeof NativeSelect>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Small: Story = {
  args: {
    size: "sm",
  },
}

export const WithGroups: Story = {
  args: { "aria-label": "과목" },
  render: (args) => (
    <NativeSelect {...args}>
      <NativeSelectOption value="">과목을 고르세요</NativeSelectOption>
      <NativeSelectOptGroup label="전공">
        <NativeSelectOption value="data-structures">
          자료구조
        </NativeSelectOption>
        <NativeSelectOption value="operating-systems">
          운영체제
        </NativeSelectOption>
        <NativeSelectOption value="databases">데이터베이스</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="교양">
        <NativeSelectOption value="writing">글쓰기와 표현</NativeSelectOption>
        <NativeSelectOption value="english">대학 영어</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}

export const Invalid: Story = {
  args: {
    "aria-invalid": true,
  },
}
