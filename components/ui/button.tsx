import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default:
          "bg-[#D91D18] text-[#FFF6EE] shadow-xs hover:bg-[#9C1B17] focus-visible:ring-[#D91D18]/50",
        destructive:
          "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border border-[#9F4C49] bg-transparent text-[#9F4C49] shadow-xs hover:bg-[#D91D18] hover:text-[#FFF6EE] focus-visible:ring-[#D91D18]/50",
        secondary:
          "bg-[#000E0D] text-[#FFF6EE] shadow-xs hover:bg-[#D91D18] focus-visible:ring-[#9F4C49]/50",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 md:h-10 px-5 md:px-4 py-2 has-[>svg]:px-4 md:has-[>svg]:px-3",
        sm: "h-11 md:h-9 rounded-md gap-1.5 px-4 md:px-3 has-[>svg]:px-3 md:has-[>svg]:px-2.5",
        lg: "h-14 md:h-11 rounded-md px-6 has-[>svg]:px-5 md:has-[>svg]:px-4",
        icon: "size-12 md:size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
