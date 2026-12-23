import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"
import { useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

type PostValues = {
  title: string
  category: string
  summary: string
  pinned: boolean
}

const categories = ["개발", "후기", "잡담"]

const meta = {
  title: "Components/Form",
  component: Form,
  // Form에 넘길 값은 각 데모 컴포넌트의 useForm()이 만든다.
  args: {} as Partial<React.ComponentProps<typeof Form>>,
} satisfies Meta<typeof Form>

export default meta

type Story = StoryObj<typeof meta>

function FormDemo({ validateOnMount = false }: { validateOnMount?: boolean }) {
  const form = useForm<PostValues>({
    defaultValues: {
      title: "",
      category: "",
      summary: "",
      pinned: false,
    },
  })
  const [publishedTitle, setPublishedTitle] = React.useState<string>()

  React.useEffect(() => {
    if (validateOnMount) {
      form.trigger()
    }
  }, [form, validateOnMount])

  function onSubmit(values: PostValues) {
    setPublishedTitle(values.title)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid w-96 gap-6">
        <FormField
          control={form.control}
          name="title"
          rules={{
            required: "제목을 입력해주세요.",
            maxLength: {
              value: 40,
              message: "제목은 40자 이내로 입력해주세요.",
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>제목</FormLabel>
              <FormControl>
                <Input placeholder="예: 25년 회고" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="category"
          rules={{ required: "카테고리를 골라주세요." }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>카테고리</FormLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="summary"
          rules={{
            minLength: {
              value: 10,
              message: "요약은 10자 이상 입력해주세요.",
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>요약</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="글 내용을 짧게 소개해주세요."
                  {...field}
                />
              </FormControl>
              <FormDescription>글 목록과 검색 결과에 보입니다.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="pinned"
          render={({ field }) => (
            <FormItem className="flex items-center gap-2">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormLabel className="font-normal">목록 맨 위에 고정</FormLabel>
            </FormItem>
          )}
        />
        <Button type="submit">발행</Button>
        {publishedTitle && (
          <p role="status" className="text-sm text-muted-foreground">
            “{publishedTitle}” 글을 발행했습니다.
          </p>
        )}
      </form>
    </Form>
  )
}

export const Default: Story = {
  render: () => <FormDemo />,
}

export const Invalid: Story = {
  render: () => <FormDemo validateOnMount />,
}
