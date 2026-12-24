"use client"

import * as React from "react"
import { ClockIcon } from "lucide-react"
import { cn } from "cn"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const pad = (value: number) => String(value).padStart(2, "0")

const hours = Array.from({ length: 24 }, (_, hour) => pad(hour))

function minutesOf(step: number) {
  const safeStep = Math.min(Math.max(Math.floor(step), 1), 60)
  return Array.from({ length: Math.ceil(60 / safeStep) }, (_, index) =>
    pad(index * safeStep)
  )
}

/** "HH:MM" 형식이 아니면 고른 값이 없는 것으로 본다. */
function splitTime(value: string): [string, string] | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value)
  return match ? [match[1]!, match[2]!] : null
}

/**
 * 시와 분을 목록에서 골라 "HH:MM" 값을 만든다. 값은 `name`을 주면 폼에 그대로 실린다.
 * 분을 고르면 팝오버가 닫히고, 시만 바꾸면 이어서 분을 고를 수 있도록 열어 둔다.
 */
function TimePicker({
  value: valueProp,
  defaultValue = "",
  onValueChange,
  name,
  placeholder = "시각 선택",
  minuteStep = 5,
  disabled,
  className,
  ...props
}: Omit<
  React.ComponentProps<"button">,
  "value" | "defaultValue" | "onChange"
> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  name?: string
  placeholder?: string
  minuteStep?: number
}) {
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState(defaultValue)
  const [open, setOpen] = React.useState(false)
  const value = valueProp ?? uncontrolledValue
  const parts = splitTime(value)
  const minutes = React.useMemo(() => minutesOf(minuteStep), [minuteStep])

  const contentRef = React.useRef<HTMLDivElement | null>(null)

  const setValue = (next: string) => {
    if (valueProp === undefined) setUncontrolledValue(next)
    onValueChange?.(next)
  }

  // 열릴 때 고른 시와 분이 각 목록 가운데에 오도록 목록만 스크롤한다. 페이지는 움직이지 않는다.
  const attachContent = React.useCallback((content: HTMLDivElement | null) => {
    contentRef.current = content
    content
      ?.querySelectorAll<HTMLElement>(
        "[data-slot=time-picker-column] [data-state=on]"
      )
      .forEach((item) => {
        const column = item.parentElement
        if (!column) return
        column.scrollTop =
          item.offsetTop - (column.clientHeight - item.offsetHeight) / 2
      })
  }, [])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="time-picker"
          data-placeholder={parts ? undefined : ""}
          disabled={disabled}
          className={cn(
            "flex h-9 w-fit min-w-32 cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-sm whitespace-nowrap tabular-nums transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground dark:aria-invalid:ring-destructive/40",
            className
          )}
          {...props}
        >
          <span data-slot="time-picker-value">
            {parts ? `${parts[0]}:${parts[1]}` : placeholder}
          </span>
          <ClockIcon
            aria-hidden="true"
            className="pointer-events-none size-4 shrink-0 text-muted-foreground"
          />
        </button>
      </PopoverTrigger>
      {name ? <input type="hidden" name={name} value={parts ? value : ""} /> : null}
      <PopoverContent
        ref={attachContent}
        align="start"
        className="flex w-auto flex-col gap-1 p-1"
        onOpenAutoFocus={(event) => {
          // 고른 항목이 있으면 그 항목에서, 없으면 시 목록 처음에서 시작한다.
          event.preventDefault()
          const content = contentRef.current
          const start =
            content?.querySelector<HTMLElement>("[data-state=on]") ??
            content?.querySelector<HTMLElement>("[data-slot=toggle-group-item]")
          start?.focus({ preventScroll: true })
        }}
      >
        <div className="flex">
          <TimeColumn
            label="시"
            items={hours}
            value={parts?.[0] ?? ""}
            onSelect={(hour) => setValue(`${hour}:${parts?.[1] ?? "00"}`)}
          />
          <TimeColumn
            label="분"
            items={minutes}
            value={parts?.[1] ?? ""}
            onSelect={(minute) => {
              setValue(`${parts?.[0] ?? "00"}:${minute}`)
              setOpen(false)
            }}
          />
        </div>
        {parts ? (
          <button
            type="button"
            data-slot="time-picker-clear"
            onClick={() => {
              setValue("")
              setOpen(false)
            }}
            className="mx-1 mb-1 h-8 cursor-pointer rounded-md text-sm text-muted-foreground outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            지우기
          </button>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

function TimeColumn({
  label,
  items,
  value,
  onSelect,
}: {
  label: string
  items: string[]
  value: string
  onSelect: (item: string) => void
}) {
  return (
    <ToggleGroup
      type="single"
      orientation="vertical"
      spacing={1}
      aria-label={label}
      value={value}
      // 고른 항목을 다시 눌러도 값이 비지 않도록 빈 값은 무시한다.
      onValueChange={(next) => {
        if (next) onSelect(next)
      }}
      data-slot="time-picker-column"
      // 초점 링(3px)이 스크롤 영역에 잘리지 않도록 안쪽 여백을 둔다.
      className="relative max-h-56 flex-col items-stretch overflow-y-auto overscroll-contain p-1"
    >
      {items.map((item) => (
        <ToggleGroupItem
          key={item}
          value={item}
          size="sm"
          aria-label={`${item}${label}`}
          className="w-12 shrink-0 justify-center tabular-nums"
        >
          {item}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { TimePicker }
