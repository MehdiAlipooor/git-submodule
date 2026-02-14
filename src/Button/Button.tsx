import React from "react";

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export const Button = ({ children, variant = "primary" }: ButtonProps) => {
  return (
    <button
      style={{
        padding: "8px 16px",
        borderRadius: "6px",
        border: "none",
        background:
          variant === "primary" ? "#2563eb" : "#e5e7eb",
        color: variant === "primary" ? "white" : "black",
        cursor: "pointer"
      }}
    >
      {children}
    </button>
  );
};
