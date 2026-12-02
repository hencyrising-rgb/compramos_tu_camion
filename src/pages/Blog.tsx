
import { useState } from "react";
import Hero from "../components/common/Hero";
import Section from "../components/common/Section";
import Tag from "../components/common/Tag";
import ArticleCard from "../components/common/ArticleCard";
import BlogSidebar from "../components/common/BlogSidebar";
import Testimonials from "../components/common/Testimonials";
import { articles, categoryNames, recentArticles } from "../data/blog";
import bg from "../assets/hero-background/background11.png";

const ALL = "All Articles";

const categories = [
  { name: ALL, count: articles.length },
  ...categoryNames.map((name) => ({
    name,
    count: articles.filter((a) => a.category === name).length,
  })),
];

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);

  // Filter by category and search text
  const visible = articles.filter(
    (a) =>
      (category === ALL || a.category === category) &&
      a.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <Hero
        tag="Knowledge & insights"
        title="Truck Buying Guides, Tips & Industry Insights"
        text="Explore expert advice on selling used trucks, vehicle valuations, Spanish regulations, documentation and commercial transport."
        image={bg}
        primaryLabel="Sell Your Truck"
        secondary={{ label: "Explore Our Story", to: "/about-us" }}
        badges={["Expert Truck Guides", "Selling Tips", "Industry Insights"]}
      />

      <Section>
        <div className="grid gap-[36px] lg:grid-cols-[1fr_380px]">

          {/* Blog Sidebar - First on mobile/tablet */}
          <div className="order-1 min-w-0 lg:order-2">
            <BlogSidebar
              search={search}
              onSearch={setSearch}
              categories={categories}
              activeCategory={category}
              onCategory={setCategory}
              recent={recentArticles}
            />
          </div>

          {/* Articles - First on desktop */}
          <div className="order-2 min-w-0 lg:order-1">
            <Tag>Latest articles</Tag>

            <h2 className="mb-[41px] mt-[15px] text-2xl leading-[40px] font-medium text-navy md:text-[40px]">
              Explore Our Latest Guides
            </h2>

            {visible.length === 0 ? (
              <p className="text-sm">No articles found.</p>
            ) : (
              <div className="grid gap-[21px] sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((a) => (
                  <ArticleCard key={a.slug} {...a} />
                ))}
              </div>
            )}
          </div>

        </div>
      </Section>

      <div className="mb-[110px]">
        <Testimonials />
      </div>
    </>
  );
}
