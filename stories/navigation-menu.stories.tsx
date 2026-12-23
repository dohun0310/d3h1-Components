import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

const categories = [
  {
    title: "개발",
    description: "Next.js와 React로 서비스를 만들며 배운 것을 정리합니다.",
  },
  {
    title: "일상",
    description: "개발 밖의 하루와 생각을 적습니다.",
  },
  {
    title: "회고",
    description: "프로젝트와 한 해를 돌아보며 남긴 글입니다.",
  },
]

const services = [
  {
    title: "이력서",
    description: "경력과 프로젝트, 기술 스택을 한눈에 정리했습니다.",
  },
  {
    title: "시간표 마법사",
    description: "과목과 교수, 강의실을 고르면 겹치지 않는 시간표를 짜 줍니다.",
  },
]

const meta = {
  title: "Components/NavigationMenu",
  component: NavigationMenu,
  parameters: {
    layout: "padded",
  },
  args: {
    "aria-label": "주 메뉴",
    viewport: true,
  },
  render: (args) => (
    <NavigationMenu {...args}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#" className={navigationMenuTriggerStyle()}>
            홈
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>블로그</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[26rem] grid-cols-[0.8fr_1fr] gap-2 break-keep">
              <li className="row-span-3">
                <NavigationMenuLink
                  href="#"
                  className="h-full justify-end bg-linear-to-b from-muted/50 to-muted p-4"
                >
                  <div className="text-lg font-medium">전체 글</div>
                  <p className="text-muted-foreground">
                    d3h1 블로그에 쓴 모든 글을 최신순으로 봅니다.
                  </p>
                </NavigationMenuLink>
              </li>
              {categories.map((category) => (
                <li key={category.title}>
                  <NavigationMenuLink href="#">
                    <div className="font-medium">{category.title}</div>
                    <p className="line-clamp-2 text-muted-foreground">
                      {category.description}
                    </p>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>서비스</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-80 gap-1 break-keep">
              {services.map((service) => (
                <li key={service.title}>
                  <NavigationMenuLink href="#">
                    <div className="font-medium">{service.title}</div>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  ),
} satisfies Meta<typeof NavigationMenu>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithoutViewport: Story = {
  args: {
    viewport: false,
  },
}
