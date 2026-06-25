import { forwardRef, type ButtonHTMLAttributes, type ReactElement } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-primary text-white shadow-md hover:shadow-lg hover:brightness-110 active:scale-[0.98]",
        secondary:
          "bg-light-card dark:bg-dark-card text-primary-700 dark:text-primary-300 border border-light-border dark:border-dark-border hover:bg-light-hover dark:hover:bg-dark-hover",
        outline:
          "border border-primary-300 dark:border-primary-700 text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950",
        ghost:
          "text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950",
        destructive:
          "bg-red-600 text-white shadow-md hover:bg-red-700 active:scale-[0.98]",
        link: "text-primary-500 underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    // When asChild is true, render the child element with button styles
    if (asChild && children && typeof children === "object" && "props" in (children as ReactElement)) {
      const child = children as ReactElement<Record<string, unknown>>;
      const { props: childProps, type: ChildType } = child;
      return (
        // @ts-expect-error — dynamic element type from child
        <ChildType
          {...childProps}
          className={cn(buttonVariants({ variant, size, className }), childProps.className as string)}
          ref={ref}
        />
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
