import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const semesters = [
  { value: "first", label: "1학기" },
  { value: "second", label: "2학기" },
  { value: "summer", label: "여름계절" },
  { value: "winter", label: "겨울계절" },
]

const sortOptions = [
  {
    value: "name",
    label: "강좌명순",
    description: "강좌 이름의 가나다 순서로 보여 줍니다.",
  },
  {
    value: "credits",
    label: "학점순",
    description: "학점이 높은 강좌부터 보여 줍니다.",
  },
]

const courseTypes = [
  { value: "all", label: "전체" },
  { value: "major", label: "전공" },
  { value: "general", label: "교양" },
]

const meta = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  args: {
    defaultValue: "first",
    "aria-label": "학기",
  },
  render: (args) => (
    <RadioGroup {...args}>
      {semesters.map((semester) => (
        <div key={semester.value} className="flex items-center gap-2">
          <RadioGroupItem
            value={semester.value}
            id={`semester-${semester.value}`}
          />
          <Label htmlFor={`semester-${semester.value}`}>{semester.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDescription: Story = {
  args: {
    defaultValue: "name",
    "aria-label": "정렬",
  },
  render: (args) => (
    <RadioGroup {...args} className="w-72">
      {sortOptions.map((option) => (
        <div key={option.value} className="flex items-start gap-3">
          <RadioGroupItem
            value={option.value}
            id={`sort-${option.value}`}
            aria-describedby={`sort-${option.value}-description`}
          />
          <div className="grid gap-1.5">
            <Label htmlFor={`sort-${option.value}`}>{option.label}</Label>
            <p
              id={`sort-${option.value}-description`}
              className="text-sm text-muted-foreground"
            >
              {option.description}
            </p>
          </div>
        </div>
      ))}
    </RadioGroup>
  ),
}

export const Horizontal: Story = {
  args: {
    defaultValue: "all",
    orientation: "horizontal",
    "aria-label": "이수구분",
  },
  render: (args) => (
    <RadioGroup {...args} className="flex gap-4">
      {courseTypes.map((type) => (
        <div key={type.value} className="flex items-center gap-2">
          <RadioGroupItem value={type.value} id={`course-type-${type.value}`} />
          <Label htmlFor={`course-type-${type.value}`}>{type.label}</Label>
        </div>
      ))}
    </RadioGroup>
  ),
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
