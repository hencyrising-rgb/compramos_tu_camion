import { Search } from "lucide-react";
import Button from "./Button";
import type { Article } from "../../data/blog";

type Props = {
  search: string;
  onSearch: (value: string) => void;
  categories: { name: string; count: number }[];
  activeCategory: string;
  onCategory: (name: string) => void;
  recent: Article[];
};

const box = "rounded-xl border border-border bg-white p-5";

export default function BlogSidebar({ search, onSearch, categories, activeCategory, onCategory, recent }: Props) {
  return (
    <aside className="space-y-6">
      {/* Search */}
      <div className={box}>
        <h3 className="text-sm font-semibold text-navy">Search</h3>
        <div className="mt-3 flex overflow-hidden rounded-md border border-border">
          <input value={search} onChange={(e) => onSearch(e.target.value)} placeholder="Search articles..." className="min-w-0 flex-1 px-3 py-2 text-xs outline-none" />
          <button aria-label="Search" className="bg-primary px-3 text-white"><Search size={14} /></button>
        </div>
      </div>

      {/* Recent articles */}
      <div className={box}>
        <h3 className="text-sm font-semibold text-navy">Recent Articles</h3>
        <ul className="mt-4 space-y-3">
          {recent.map(({ slug, title }) => (
            <li key={slug} className="flex items-center gap-3">
              <img src={`/images/blog/${slug}.jpg`} alt="" className="h-10 w-12 shrink-0 rounded object-cover" />
              <span className="text-xs leading-snug">{title}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div className={box}>
        <h3 className="text-sm font-semibold text-navy">Categories</h3>
        <ul className="mt-4 space-y-1">
          {categories.map(({ name, count }) => (
            <li key={name}>
              <button
                onClick={() => onCategory(name)}
                className={`flex w-full justify-between rounded-full px-3 py-1.5 text-xs ${activeCategory === name ? "bg-primary text-white" : "hover:text-primary"}`}
              >
                {name}
                <span>({count})</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="rounded-xl bg-navy p-5">
        <h3 className="text-sm font-semibold text-white">Planning to Sell Your Truck?</h3>
        <p className="mt-2 text-xs text-white/70">Get started with a professional valuation from our team. Fast, free, and with no obligations.</p>
        <Button to="/get-a-free-valuation" className="mt-4 w-full">Appraise Your Truck</Button>
      </div>
    </aside>
  );
}
