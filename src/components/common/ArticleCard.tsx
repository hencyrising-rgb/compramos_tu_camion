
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
      ? "bg-[#F176121A] text-primary"
      : "bg-[#F3F3F3] text-[#3B3F45]";

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[12px] border border-[#E7E7E8] bg-white ">
      <div className="aspect-[326/183]">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover"
      />
      </div>

      <div className="flex flex-1 flex-col p-[20px]">
        <span className={`self-start rounded px-[12px] py-[8px] text-[12px] leading-[12px] ${chip}`}>
          {category}
        </span>

        <h3 className="mt-[10px] text-[16px] font-semibold leading-[28px] text-navy">
          {title}
        </h3>

        <p className="mt-[15px] text-[14px] leading-[20px] text-[#3B3F45]">
          {excerpt}
        </p>

        <Link
          to={`/blog`}
          className=" flex items-center gap-[6px] mt-[30px] text-[14px] leading-[14px] font-medium text-primary"
        >
          Read Article <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}
