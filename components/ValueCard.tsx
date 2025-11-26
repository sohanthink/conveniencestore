import { ReactNode } from "react";

interface ValueCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: "orange" | "red" | "blue";
}

export default function ValueCard({
  icon,
  title,
  description,
  variant = "orange",
}: ValueCardProps) {
  const bgColors = {
    orange: "bg-[var(--brand-orange)]",
    red: "bg-[var(--brand-red)]",
    blue: "bg-[var(--brand-blue)]",
  };

  return (
    <div className="text-center">
      <div
        className={`w-16 h-16 ${bgColors[variant]} rounded-full flex items-center justify-center mx-auto mb-4`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

