interface CheckListProps {
  items: string[];
  light?: boolean;
}

export default function CheckList({ items, light = false }: CheckListProps) {
  return (
    <ul className="space-y-4 text-lg">
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <span className="text-[var(--brand-orange)] mr-3 font-bold">✓</span>
          <span className={light ? "text-white" : "text-gray-700"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

