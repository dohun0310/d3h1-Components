import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const slides = [
  "Next.js로 블로그 다시 만들기",
  "LCP를 개선한 방법",
  "Unreal Fest 2023 Seoul 후기",
  "2025년 회고",
  "결국 셀프 호스팅을 하게 됐다",
]

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  args: {
    className: "w-full max-w-xs",
  },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide}>
            <div className="flex aspect-square items-center justify-center rounded-lg bg-muted p-6 text-center text-lg font-semibold">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
} satisfies Meta<typeof Carousel>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const MultipleItems: Story = {
  args: {
    opts: {
      align: "start",
    },
    className: "w-full max-w-sm",
  },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent>
        {slides.map((slide) => (
          <CarouselItem key={slide} className="basis-1/2">
            <div className="flex aspect-square items-center justify-center rounded-lg bg-muted p-4 text-center text-sm font-medium">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}

export const Vertical: Story = {
  args: {
    orientation: "vertical",
    opts: {
      align: "start",
    },
  },
  render: (args) => (
    <Carousel {...args}>
      <CarouselContent className="h-56">
        {slides.map((slide) => (
          <CarouselItem key={slide} className="basis-1/2">
            <div className="flex h-full items-center justify-center rounded-lg bg-muted p-4 text-center text-sm font-medium">
              {slide}
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  ),
}
