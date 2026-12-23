import type { Meta, StoryObj } from "@storybook/react-vite"
import * as React from "react"

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

const totalPages = 10

/**
 * 첫 페이지와 마지막 페이지, 현재 페이지 앞뒤만 보여 주고
 * 나머지는 줄임표로 묶는다.
 */
function getPageItems(page: number) {
  const pages = [...new Set([1, page - 1, page, page + 1, totalPages])]
    .filter((value) => value >= 1 && value <= totalPages)
    .sort((a, b) => a - b)
  const items: (number | "ellipsis")[] = []

  pages.forEach((value, index) => {
    if (index > 0 && value - pages[index - 1] > 1) items.push("ellipsis")
    items.push(value)
  })

  return items
}

function PaginationDemo() {
  const [page, setPage] = React.useState(1)
  const isFirst = page === 1
  const isLast = page === totalPages

  return (
    <div className="flex flex-col items-center gap-4">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              aria-disabled={isFirst}
              tabIndex={isFirst ? -1 : undefined}
              className={isFirst ? "pointer-events-none opacity-50" : undefined}
              onClick={(event) => {
                event.preventDefault()
                setPage((current) => Math.max(1, current - 1))
              }}
            />
          </PaginationItem>
          {getPageItems(page).map((item, index) =>
            item === "ellipsis" ? (
              <PaginationItem key={`ellipsis-${index}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={item}>
                <PaginationLink
                  href="#"
                  isActive={item === page}
                  onClick={(event) => {
                    event.preventDefault()
                    setPage(item)
                  }}
                >
                  {item}
                </PaginationLink>
              </PaginationItem>
            )
          )}
          <PaginationItem>
            <PaginationNext
              href="#"
              aria-disabled={isLast}
              tabIndex={isLast ? -1 : undefined}
              className={isLast ? "pointer-events-none opacity-50" : undefined}
              onClick={(event) => {
                event.preventDefault()
                setPage((current) => Math.min(totalPages, current + 1))
              }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p className="text-sm text-muted-foreground">
        블로그 글 목록 {totalPages}페이지 중 {page}페이지
      </p>
    </div>
  )
}

const meta = {
  title: "Components/Pagination",
  component: Pagination,
} satisfies Meta<typeof Pagination>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#">3</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  ),
}

export const Interactive: Story = {
  render: () => <PaginationDemo />,
}
