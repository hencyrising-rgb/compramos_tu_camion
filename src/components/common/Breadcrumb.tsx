import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Container from "./Container";

type Props = { items: { label: string; to?: string }[] }; // last item = current page (no link)

export default function Breadcrumb({ items }: Props) {
  return (
    <Container className="py-4">
      <nav className="inline-flex flex-wrap items-center gap-2 rounded-lg bg-light px-3 py-2 text-xs">
        {items.map(({ label, to }, i) => (
          <span key={label} className="flex items-center gap-2">
            {i > 0 && <ChevronRight size={12} />}
            {to ? <Link to={to} className="hover:text-primary">{label}</Link> : <span className="text-primary">{label}</span>}
          </span>
        ))}
      </nav>
    </Container>
  );
}
