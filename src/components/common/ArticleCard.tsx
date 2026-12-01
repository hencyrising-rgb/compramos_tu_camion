
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Article } from "../../data/blog";

export default function ArticleCard({
  slug,
  title,
  category,
  excerpt,
  image,
}: Article) {
  const chip =
    category === "Tips & Guides"
      ? "bg-primary/10 text-primary"
      : "bg-light text-gray";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white">
      <img
        src={image}
        alt={title}
        className="h-40 w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-4">
        <span className={`self-start rounded px-2 py-1 text-[10px] ${chip}`}>
          {category}
        </span>

        <h3 className="mt-3 text-sm font-semibold leading-snug text-navy">
          {title}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-gray">
          {excerpt}
        </p>

        <Link
          to={`/blog/${slug}`}
          className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-primary"
        >
          Read Article <ArrowRight size={12} />
        </Link>
      </div>
    </article>
  );
}
