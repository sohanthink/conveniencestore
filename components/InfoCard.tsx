import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  children: ReactNode;
  accentColor?: "orange" | "red" | "blue";
}

export default function InfoCard({
  title,
  children,
  accentColor = "orange",
}: InfoCardProps) {
  const borderColors = {
    orange: "border-[var(--brand-orange)]",
    red: "border-[var(--brand-red)]",
    blue: "border-[var(--brand-blue)]",
  };

  return (
    <div
      className={`bg-white rounded-xl shadow-lg p-8 border-t-4 ${borderColors[accentColor]}`}
    >
      <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
      <div className="text-gray-700">{children}</div>
    </div>
  );
}

