import { ButtonHTMLAttributes, ReactNode } from "react";

interface SocialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
}

export default function SocialButton({ icon, children, ...props }: SocialButtonProps) {
  return (
    <button
      className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
