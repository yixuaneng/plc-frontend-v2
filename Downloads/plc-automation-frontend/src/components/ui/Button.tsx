import React from "react";
import clsx from "clsx";

export type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  className
}) => {
  return (
    <button
      className={clsx(
        "px-6 py-3 rounded-md font-medium transition duration-200",
        variant === "primary" &&
          "bg-secondary text-white hover:bg-primary",
        variant === "outline" &&
          "border border-secondary text-secondary hover:bg-secondary hover:text-white",
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;