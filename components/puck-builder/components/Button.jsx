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
    primary: `
      bg-[var(--site-color-accent)]
      text-[var(--site-color-on-accent)]
      hover:bg-[var(--site-color-accent-hover)]
    `,
    secondary: `
      border-current/20
      text-inherit
      hover:bg-current/5
      hover:border-current/40
    `,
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
