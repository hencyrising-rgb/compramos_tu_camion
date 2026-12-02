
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

const box =
  "w-full min-w-0 rounded-[12px] border border-[#CED5DD] bg-white p-4 sm:p-5 md:p-[25px]";

export default function BlogSidebar({
  search,
  onSearch,
  categories,
  activeCategory,
  onCategory,
  recent,
}: Props) {
  return (
    <aside className="w-full min-w-0 space-y-5 sm:space-y-6">

      {/* Search */}
      <div className={box}>
        <h3 className="text-[16px] leading-[20px] font-semibold text-navy">
          Search
        </h3>

        <div className="mt-[18px] flex min-w-0 overflow-hidden rounded-full border border-[#E7E7E8]">
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search articles..."
            className="h-[40px] min-w-0 flex-1 px-3 text-[14px] leading-[14px] outline-none"
          />

          <button
            aria-label="Search"
            type="button"
            className="flex shrink-0 items-center justify-center bg-primary px-[12px] text-white transition-colors hover:bg-[#00695C]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.66797 7.11241C2.66797 9.56537 4.65946 11.5569 7.11241 11.5569C9.56537 11.5569 11.5569 9.56537 11.5569 7.11241C11.5569 4.65946 9.56537 2.66797 7.11241 2.66797V7.11241"
                strokeWidth="1.77778"
                strokeLinecap="round"
                stroke="white"
              />
              <path
                d="M10.668 10.668L14.2235 14.2235"
                strokeWidth="1.77778"
                strokeLinecap="round"
                stroke="white"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Recent Articles */}
      <div className={box}>
        <h3 className="text-[16px] leading-[20px] font-semibold text-navy">
          Recent Articles
        </h3>

        <ul className="mt-[20px] space-y-[15px]">
          {recent.map(({ slug, title, image }) => (
            <li
              key={slug}
              className="flex min-w-0 items-start gap-3"
            >
              <img
                src={image}
                alt={title}
                className="h-[52px] w-[64px] shrink-0 rounded-[6px] object-cover"
              />

              <span className="min-w-0 flex-1 break-words text-[13px] leading-[19px] text-[#6C6F73] sm:text-[14px] sm:leading-[20px]">
                {title}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Categories */}
      <div className={box}>
        <h3 className="text-[16px] leading-[20px] font-semibold text-navy">
          Categories
        </h3>

        <ul className="mt-[15px] space-y-1">
          {categories.map(({ name, count }) => (
            <li key={name} className="min-w-0">
              <button
                type="button"
                onClick={() => onCategory(name)}
                className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-full px-3 py-[10px] text-left text-[13px] leading-[18px] transition-colors sm:px-[15px] sm:text-[14px] sm:leading-[14px] ${
                  activeCategory === name
                    ? "bg-primary text-white"
                    : "text-navy hover:text-primary"
                }`}
              >
                <span className="min-w-0 flex-1 break-words">
                  {name}
                </span>

                <span className="shrink-0">({count})</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA */}
      <div className="w-full min-w-0 rounded-[12px] bg-navy p-4 sm:p-5 md:p-[25px]">
        <h3 className="text-[18px] leading-[22px] font-semibold text-white">
          Planning to Sell Your Truck?
        </h3>

        <p className="mt-[10px] text-[14px] leading-[20px] text-[#9CAABB]">
          Get started with a professional valuation from our team. Fast,
          free, and with no obligations.
        </p>

        <Button
          to="/get-a-free-valuation#valuation"
          className="mt-[20px] w-full"
        >
          Appraise Your Truck
        </Button>
      </div>
    </aside>
  );
}
