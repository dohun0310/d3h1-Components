import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const visitorData = [
  { month: "7월", pc: 186, mobile: 80 },
  { month: "8월", pc: 305, mobile: 200 },
  { month: "9월", pc: 237, mobile: 120 },
  { month: "10월", pc: 173, mobile: 190 },
  { month: "11월", pc: 209, mobile: 130 },
  { month: "12월", pc: 214, mobile: 140 },
]

const visitorConfig = {
  pc: {
    label: "PC",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "모바일",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

const creditData = [
  { semester: "1-1", major: 6, general: 12 },
  { semester: "1-2", major: 9, general: 9 },
  { semester: "2-1", major: 12, general: 6 },
  { semester: "2-2", major: 15, general: 3 },
  { semester: "3-1", major: 15, general: 3 },
  { semester: "3-2", major: 18, general: 0 },
]

const creditConfig = {
  major: {
    label: "전공",
    color: "var(--chart-3)",
  },
  general: {
    label: "교양",
    color: "var(--chart-4)",
  },
} satisfies ChartConfig

// 조각 색은 ChartConfig가 만드는 --color-<category> 변수를 씀
const categoryData = [
  { category: "majorRequired", credits: 21 },
  { category: "majorElective", credits: 36 },
  { category: "generalRequired", credits: 17 },
  { category: "generalElective", credits: 15 },
  { category: "freeElective", credits: 9 },
].map((item) => ({ ...item, fill: `var(--color-${item.category})` }))

const categoryConfig = {
  credits: {
    label: "학점",
  },
  majorRequired: {
    label: "전공필수",
    color: "var(--chart-1)",
  },
  majorElective: {
    label: "전공선택",
    color: "var(--chart-2)",
  },
  generalRequired: {
    label: "교양필수",
    color: "var(--chart-3)",
  },
  generalElective: {
    label: "교양선택",
    color: "var(--chart-4)",
  },
  freeElective: {
    label: "일반선택",
    color: "var(--chart-5)",
  },
} satisfies ChartConfig

const meta = {
  title: "Components/Chart",
  component: ChartContainer,
  args: {
    config: visitorConfig,
    className: "h-60 w-96",
    children: (
      <BarChart data={visitorData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="pc" fill="var(--color-pc)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    ),
  },
} satisfies Meta<typeof ChartContainer>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithLegend: Story = {
  args: {
    config: creditConfig,
    children: (
      <LineChart data={creditData} margin={{ left: 12, right: 12 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="semester"
          tickLine={false}
          tickMargin={8}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="major"
          type="monotone"
          stroke="var(--color-major)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="general"
          type="monotone"
          stroke="var(--color-general)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    ),
  },
}

export const Donut: Story = {
  args: {
    config: categoryConfig,
    children: (
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="category" hideLabel />}
        />
        <Pie
          data={categoryData}
          dataKey="credits"
          nameKey="category"
          innerRadius={48}
        />
        <ChartLegend
          content={
            <ChartLegendContent nameKey="category" className="flex-wrap" />
          }
          itemSorter={null}
        />
      </PieChart>
    ),
  },
}
