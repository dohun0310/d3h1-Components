import * as React from "react"
import { cn } from "cn"

function Logo({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      data-slot="logo"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 29 51"
      fill="currentColor"
      className={cn("h-16 w-auto", className)}
      {...props}
    >
      <path d="M0.00897648 0.0402696L28.7287 7.33987H28.6509V43.889L20.1492 7.33987H1.71052L10.3399 44.3663H29L12.7117 51H0V0L0.00897648 0.0402696Z" />
    </svg>
  )
}

export { Logo }
