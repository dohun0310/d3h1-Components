import type { Meta, StoryObj } from "@storybook/react-vite"
import { SearchIcon, XIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group"

const meta = {
  title: "Components/InputGroup",
  component: InputGroup,
} satisfies Meta<typeof InputGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <InputGroup {...args} className="w-80">
      <InputGroupInput
        placeholder="강좌명, 과목코드, 교수명"
        aria-label="검색어"
      />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithText: Story = {
  render: (args) => (
    <div className="grid w-80 gap-3">
      <InputGroup {...args}>
        <InputGroupInput
          type="number"
          defaultValue={15}
          aria-label="최소 학점"
        />
        <InputGroupAddon>
          <InputGroupText>최소</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>학점</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup {...args}>
        <InputGroupInput
          type="number"
          defaultValue={18}
          aria-label="최대 학점"
        />
        <InputGroupAddon>
          <InputGroupText>최대</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>학점</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const WithButton: Story = {
  render: (args) => (
    <InputGroup {...args} className="w-80">
      <InputGroupInput defaultValue="운영체제" aria-label="검색어" />
      <InputGroupAddon>
        <SearchIcon />
      </InputGroupAddon>
      <InputGroupAddon align="inline-end">
        <InputGroupButton size="icon-xs" aria-label="지우기">
          <XIcon />
        </InputGroupButton>
        <InputGroupButton variant="secondary">검색</InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const WithTextarea: Story = {
  render: (args) => (
    <InputGroup {...args} className="w-96">
      <InputGroupTextarea
        placeholder="프로젝트에서 맡은 일과 결과를 적어주세요."
        aria-label="프로젝트 설명"
      />
      <InputGroupAddon align="block-end">
        <InputGroupText>최대 500자</InputGroupText>
        <InputGroupButton variant="default" size="sm" className="ml-auto">
          저장
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

export const Invalid: Story = {
  render: (args) => (
    <div className="grid w-80 gap-2">
      <InputGroup {...args}>
        <InputGroupInput
          type="number"
          defaultValue={30}
          aria-label="최대 학점"
          aria-invalid
          aria-describedby="max-credits-error"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>학점</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <p id="max-credits-error" className="text-sm text-destructive">
        신청할 수 있는 최대 학점을 넘었습니다.
      </p>
    </div>
  ),
}
