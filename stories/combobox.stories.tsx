import type { Meta, StoryObj } from "@storybook/react-vite"

import { Button } from "@/components/ui/button"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox"

const courses = [
  "자료구조",
  "알고리즘",
  "운영체제",
  "데이터베이스",
  "컴퓨터네트워크",
  "소프트웨어공학",
  "웹프로그래밍",
  "인공지능",
]

type CourseGroup = {
  value: string
  items: string[]
}

const courseGroups: CourseGroup[] = [
  { value: "전공필수", items: ["자료구조", "알고리즘", "운영체제"] },
  { value: "전공선택", items: ["데이터베이스", "웹프로그래밍", "인공지능"] },
  { value: "교양", items: ["글쓰기", "대학영어", "철학의 이해"] },
]

const meta = {
  title: "Components/Combobox",
  component: Combobox,
} satisfies Meta<typeof Combobox>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Combobox items={courses}>
      <ComboboxInput
        placeholder="과목명 검색"
        aria-label="과목명"
        className="w-72"
      />
      <ComboboxContent>
        <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>
        <ComboboxList aria-label="과목 목록">
          {(course: string) => (
            <ComboboxItem key={course} value={course}>
              {course}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const WithClear: Story = {
  render: () => (
    <Combobox items={courses} defaultValue="운영체제">
      <ComboboxInput
        showClear
        placeholder="과목명 검색"
        aria-label="과목명"
        className="w-72"
      />
      <ComboboxContent>
        <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>
        <ComboboxList aria-label="과목 목록">
          {(course: string) => (
            <ComboboxItem key={course} value={course}>
              {course}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

export const Groups: Story = {
  render: () => (
    <Combobox items={courseGroups}>
      <ComboboxInput
        placeholder="과목명 검색"
        aria-label="과목명"
        className="w-72"
      />
      <ComboboxContent>
        <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>
        <ComboboxList aria-label="과목 목록">
          {(group: CourseGroup, index: number) => (
            <ComboboxGroup key={group.value} items={group.items}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(course: string) => (
                  <ComboboxItem key={course} value={course}>
                    {course}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}

function MultipleDemo() {
  const anchor = useComboboxAnchor()

  return (
    <Combobox
      multiple
      autoHighlight
      items={courses}
      defaultValue={["자료구조", "운영체제"]}
    >
      <ComboboxChips ref={anchor} className="w-80">
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((course) => (
                <ComboboxChip key={course}>{course}</ComboboxChip>
              ))}
              <ComboboxChipsInput placeholder="과목 추가" aria-label="과목명" />
            </>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>
        <ComboboxList aria-label="과목 목록">
          {(course: string) => (
            <ComboboxItem key={course} value={course}>
              {course}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}

export const Multiple: Story = {
  render: () => <MultipleDemo />,
}

export const WithTriggerButton: Story = {
  render: () => (
    <Combobox items={courses}>
      <ComboboxTrigger
        aria-label="과목 선택"
        render={
          <Button
            variant="outline"
            className="w-56 justify-between font-normal"
          />
        }
      >
        <ComboboxValue placeholder="과목 선택" />
      </ComboboxTrigger>
      <ComboboxContent aria-label="과목 검색">
        <ComboboxInput
          showTrigger={false}
          placeholder="과목명 검색"
          aria-label="과목명"
        />
        <ComboboxEmpty>검색 결과가 없습니다.</ComboboxEmpty>
        <ComboboxList aria-label="과목 목록">
          {(course: string) => (
            <ComboboxItem key={course} value={course}>
              {course}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}
