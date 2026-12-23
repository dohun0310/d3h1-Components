"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Toggle as TogglePrimitive } from "radix-ui"

const toggleVariants = cva(
  "inline-flex cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline:
          "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground data-[state=on]:border-primary",
      },
      size: {
        default: "h-9 min-w-9 px-2",
        sm: "h-8 min-w-8 px-1.5",
        lg: "h-10 min-w-10 px-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

/**
 * 마지막으로 토글을 터치한 시각. 토글마다 따로 들면, iOS가 만들어 낸 클릭이 누른 적 없는 토글로
 * 배달됐을 때 그 토글이 켜져 버린다. 모든 토글이 함께 보도록 한곳에 둔다.
 */
let lastTouchAt = Number.NEGATIVE_INFINITY

/** 터치 후 이 시간 안에 오는 클릭은 그 터치가 만들어 낸 것으로 본다. */
const synthesizedClickWindow = 1000

/**
 * iOS Safari는 탭이 빠르면 두 번째 탭의 클릭을 먼저 누른 요소에 합성해 보낸다. 그래서 터치에서는
 * `pointerdown`에 곧바로 토글하고, 뒤따르는 클릭은 `preventDefault()`와 마지막 터치 시각 비교로
 * 막는다. 마우스와 키보드는 클릭을 그대로 쓴다.
 */
function Toggle({
  className,
  variant,
  size,
  pressed: pressedProp,
  defaultPressed = false,
  onPressedChange,
  onPointerDown,
  onPointerUp,
  onPointerCancel,
  onClick,
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>) {
  const [uncontrolledPressed, setUncontrolledPressed] =
    React.useState(defaultPressed)
  const pressed = pressedProp ?? uncontrolledPressed
  // 터치로 바꾸기 전의 값. 스크롤로 터치가 취소되면 이 값으로 되돌린다.
  const pressedBeforeTouch = React.useRef<boolean | null>(null)

  const setPressed = (next: boolean) => {
    if (pressedProp === undefined) setUncontrolledPressed(next)
    onPressedChange?.(next)
  }

  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      pressed={pressed}
      onPressedChange={setPressed}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (
          event.defaultPrevented ||
          event.pointerType === "mouse" ||
          !event.isPrimary ||
          props.disabled
        )
          return
        event.preventDefault()
        event.currentTarget.focus()
        lastTouchAt = event.timeStamp
        pressedBeforeTouch.current = pressed
        setPressed(!pressed)
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event)
        if (pressedBeforeTouch.current === null) return
        pressedBeforeTouch.current = null
        // 길게 누른 뒤에 오는 클릭도 막도록 손을 뗀 시각부터 다시 잰다.
        lastTouchAt = event.timeStamp
      }}
      // 손가락으로 스크롤을 시작하면 브라우저가 제스처를 가져간다. 그때 바꾼 값은 되돌린다.
      onPointerCancel={(event) => {
        onPointerCancel?.(event)
        if (pressedBeforeTouch.current === null) return
        setPressed(pressedBeforeTouch.current)
        pressedBeforeTouch.current = null
      }}
      onClick={(event) => {
        onClick?.(event)
        // 터치가 만들어 낸 클릭이면 Radix가 한 번 더 토글하지 않도록 막는다.
        // 키보드로 누른 클릭(detail이 0)은 터치 직후여도 그대로 둔다.
        if (
          event.detail !== 0 &&
          event.timeStamp - lastTouchAt < synthesizedClickWindow
        )
          event.preventDefault()
      }}
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
