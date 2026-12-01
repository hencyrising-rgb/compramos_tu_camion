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
  ...categoryNames.map((name) => ({ name, count: articles.filter((a) => a.category === name).length })),
];

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);

  // filter by category and by search text
  const visible = articles.filter(
    (a) => (category === ALL || a.category === category) && a.title.toLowerCase().includes(search.toLowerCase())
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
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          <div>
            <Tag>Latest articles</Tag>
            <h2 className="mb-8 mt-3 text-2xl font-medium text-navy md:text-3xl">Explore Our Latest Guides</h2>

            {visible.length === 0 ? (
              <p className="text-sm">No articles found.</p>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visible.map((a) => <ArticleCard key={a.slug} {...a} />)}
              </div>
            )}
          </div>

          <BlogSidebar
            search={search}
            onSearch={setSearch}
            categories={categories}
            activeCategory={category}
            onCategory={setCategory}
            recent={recentArticles}
          />
        </div>
      </Section>

      <Testimonials />
    </>
  );
}
