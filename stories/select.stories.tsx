import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const categories = ["개발", "후기", "잡담"]

const meta = {
  title: "Components/Select",
  component: Select,
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-44" aria-label="카테고리">
        <SelectValue placeholder="카테고리 선택" />
      </SelectTrigger>
      <SelectContent>
        {categories.map((category) => (
          <SelectItem key={category} value={category}>
            {category}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  ),
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Groups: Story = {
  args: {
    defaultValue: "Next.js",
  },
  render: (args) => (
    <Select {...args}>
      <SelectTrigger className="w-44" aria-label="대표 기술">
        <SelectValue placeholder="기술 선택" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>언어</SelectLabel>
          <SelectItem value="TypeScript">TypeScript</SelectItem>
          <SelectItem value="JavaScript">JavaScript</SelectItem>
          <SelectItem value="Python">Python</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>프레임워크</SelectLabel>
          <SelectItem value="Next.js">Next.js</SelectItem>
          <SelectItem value="React">React</SelectItem>
          <SelectItem value="Express">Express</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>도구</SelectLabel>
          <SelectItem value="Git">Git</SelectItem>
          <SelectItem value="Docker">Docker</SelectItem>
          <SelectItem value="Figma">Figma</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div className="flex items-center gap-2">
      <Select {...args}>
        <SelectTrigger size="sm" className="w-36" aria-label="카테고리">
          <SelectValue placeholder="작게" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select {...args}>
        <SelectTrigger className="w-36" aria-label="카테고리">
          <SelectValue placeholder="기본" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  ),
}

export const Disabled: Story = {
  args: {
    defaultValue: "개발",
    disabled: true,
  },
}

export const Invalid: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Select {...args}>
        <SelectTrigger
          className="w-44"
          aria-label="카테고리"
          aria-invalid
          aria-describedby="category-error"
        >
          <SelectValue placeholder="카테고리 선택" />
        </SelectTrigger>
        <SelectContent>
          {categories.map((category) => (
            <SelectItem key={category} value={category}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p id="category-error" className="text-sm text-destructive">
        카테고리를 골라주세요.
      </p>
    </div>
  ),
}
