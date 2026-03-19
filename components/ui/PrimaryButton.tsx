import { ReactNode } from "react";

interface PrimaryButtonProps {
    children: ReactNode;
    href?: string;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset";
}

export default function PrimaryButton({
    children,
    href,
    onClick,
    className = "",
    type = "button",
}: PrimaryButtonProps) {
    const base =
        "inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";

    if (href) {
        return (
            <a href={href} className={`${base} ${className}`}>
                {children}
            </a>
        );
    }

    return (
        <button type={type} onClick={onClick} className={`${base} ${className}`}>
            {children}
        </button>
    );
}
