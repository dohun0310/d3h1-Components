import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

const weekdays = ["월", "화", "수", "목", "금"]

const semesterTypes = [
  {
    value: "regular",
    title: "정규 학기",
    description: "학기 중에 듣는 1학기와 2학기",
  },
  {
    value: "seasonal",
    title: "계절 학기",
    description: "방학 중에 짧게 듣는 여름·겨울 학기",
  },
]

const meta = {
  title: "Components/Field",
  component: Field,
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal", "responsive"],
    },
  },
} satisfies Meta<typeof Field>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Field {...args} className="w-80">
      <FieldLabel htmlFor="course-name">과목명</FieldLabel>
      <Input id="course-name" placeholder="예: 자료구조" />
      <FieldDescription>
        과목명이나 과목코드로 찾을 수 있습니다.
      </FieldDescription>
    </Field>
  ),
}

export const Horizontal: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <Field {...args} className="w-96">
      <FieldContent>
        <FieldLabel htmlFor="avoid-first-period">1교시 피하기</FieldLabel>
        <FieldDescription>
          1교시에 시작하는 강의가 없는 조합만 보여 줍니다.
        </FieldDescription>
      </FieldContent>
      <Switch id="avoid-first-period" />
    </Field>
  ),
}

export const Invalid: Story = {
  render: (args) => (
    <Field {...args} data-invalid className="w-80">
      <FieldLabel htmlFor="timetable-name">시간표 이름</FieldLabel>
      <Input id="timetable-name" aria-invalid />
      <FieldError errors={[{ message: "시간표 이름을 입력해주세요." }]} />
    </Field>
  ),
}

export const ChoiceCard: Story = {
  args: { orientation: "horizontal" },
  render: ({ orientation }) => (
    <FieldSet className="w-96">
      <FieldLegend variant="label">학기 종류</FieldLegend>
      <FieldDescription>시간표를 만들 학기를 고르세요.</FieldDescription>
      <RadioGroup aria-label="학기 종류" defaultValue="regular">
        {semesterTypes.map((semester) => (
          <FieldLabel
            key={semester.value}
            htmlFor={`semester-${semester.value}`}
          >
            <Field orientation={orientation}>
              <FieldContent>
                <FieldTitle>{semester.title}</FieldTitle>
                <FieldDescription>{semester.description}</FieldDescription>
              </FieldContent>
              <RadioGroupItem
                value={semester.value}
                id={`semester-${semester.value}`}
              />
            </Field>
          </FieldLabel>
        ))}
      </RadioGroup>
    </FieldSet>
  ),
}

function TimetableConditionsDemo() {
  const [minCredits, setMinCredits] = React.useState("15")
  const [maxCredits, setMaxCredits] = React.useState("18")
  const invalid = Number(minCredits) > Number(maxCredits)

  return (
    <form className="w-96" onSubmit={(event) => event.preventDefault()}>
      <FieldSet>
        <FieldLegend>조합 조건</FieldLegend>
        <FieldDescription>조건에 맞는 시간표 조합만 만듭니다.</FieldDescription>
        <FieldGroup>
          <div className="grid grid-cols-2 items-start gap-4">
            <Field>
              <FieldLabel htmlFor="min-credits">최소 학점</FieldLabel>
              <Input
                id="min-credits"
                type="number"
                min={1}
                value={minCredits}
                onChange={(event) => setMinCredits(event.target.value)}
              />
            </Field>
            <Field data-invalid={invalid}>
              <FieldLabel htmlFor="max-credits">최대 학점</FieldLabel>
              <Input
                id="max-credits"
                type="number"
                min={1}
                value={maxCredits}
                aria-invalid={invalid}
                onChange={(event) => setMaxCredits(event.target.value)}
              />
              {invalid && (
                <FieldError>최소 학점보다 작을 수 없습니다.</FieldError>
              )}
            </Field>
          </div>
          <FieldSeparator />
          <FieldSet>
            <FieldLegend variant="label">공강일</FieldLegend>
            <FieldDescription>
              수업 없이 비워 둘 요일을 고르세요.
            </FieldDescription>
            <FieldGroup
              data-slot="checkbox-group"
              className="flex-row flex-wrap"
            >
              {weekdays.map((day) => (
                <Field key={day} orientation="horizontal" className="w-auto">
                  <Checkbox id={`free-day-${day}`} />
                  <FieldLabel
                    htmlFor={`free-day-${day}`}
                    className="font-normal"
                  >
                    {day}요일
                  </FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <Field orientation="horizontal">
            <Button type="submit">조합 만들기</Button>
          </Field>
        </FieldGroup>
      </FieldSet>
    </form>
  )
}

export const TimetableConditions: Story = {
  parameters: { controls: { disable: true } },
  render: () => <TimetableConditionsDemo />,
}
