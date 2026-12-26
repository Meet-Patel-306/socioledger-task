import React from "react";

export const Button = ({
  children,
  variant = "primary",
  size = "medium",
  className = "",
  ...props
}) => {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    rounded-md border border-transparent
    font-semibold leading-none whitespace-nowrap
    no-underline
    transition-all duration-150 ease-in-out
    focus-visible:outline-2 focus-visible:outline-offset-2
    focus-visible:outline-current
  `;

  const variants = {
    primary: `bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200`,

    secondary: `border border-neutral-200 bg-white text-black hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800`,
  };

  const sizes = {
    medium: "px-[18px] py-[11px] text-[var(--site-text-small)]",
    large: "px-[26px] py-4 text-[var(--site-text-body)]",
  };

  return (
    <a
      className={`
        ${baseStyles}
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.medium}
        ${className}
        ${variant === "primary" && size === "large" ? "group" : ""}
      `}
      {...props}
    >
      {children}

      {variant === "primary" && size === "large" && (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-150 group-hover:translate-x-[3px] motion-reduce:transform-none"
        >
          →
        </span>
      )}
    </a>
  );
};
