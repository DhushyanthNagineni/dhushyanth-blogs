import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getBlogs } from "../services/blogService";
import { getImageUrl } from "../services/storageService";
import { calculateReadingTime } from "../utils/readingTime";

const Blogs = () => {
const [blogs, setBlogs] = useState([]);
const [searchTerm, setSearchTerm] = useState("");
const [selectedCategory, setSelectedCategory] =
useState("All");

useEffect(() => {
loadBlogs();
}, []);

const loadBlogs = async () => {
try {
const response = await getBlogs();
setBlogs(response.documents);
} catch (error) {
console.error(error);
}
};

const categories = [
"All",
...new Set(
blogs
.map((blog) => blog.category)
.filter(Boolean)
),
];

const totalBlogs = blogs.length;
const categoryCount = Math.max(categories.length - 1, 0);
const topCategories = categories
  .filter((category) => category !== "All")
  .slice(0, 3);

const filteredBlogs = blogs.filter((blog) => {
const search = searchTerm.toLowerCase();


const matchesSearch =
  blog.title?.toLowerCase().includes(search) ||
  blog.category?.toLowerCase().includes(search) ||
  blog.tags?.toLowerCase().includes(search);

const matchesCategory =
  selectedCategory === "All" ||
  blog.category === selectedCategory;

return matchesSearch && matchesCategory;


});

const featuredBlog =
  filteredBlogs.length > 1
    ? filteredBlogs[0]
    : null;

const gridBlogs =
  filteredBlogs.length > 1
    ? filteredBlogs.slice(1)
    : filteredBlogs;

return (
<div className="bg-white">

  {/* HERO */}

  <section className="relative overflow-hidden py-12 sm:py-16 bg-[radial-gradient(60%_60%_at_15%_10%,rgba(34,197,94,0.18),transparent_60%),radial-gradient(50%_50%_at_85%_15%,rgba(59,130,246,0.16),transparent_60%),radial-gradient(40%_40%_at_70%_85%,rgba(250,204,21,0.14),transparent_55%)]">

    <div className="absolute top-10 left-8 h-64 w-64 rounded-full bg-green-200 blur-3xl opacity-25" />
    <div className="absolute right-6 top-6 h-72 w-72 rounded-full bg-blue-200 blur-3xl opacity-25" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
      <div className="grid items-center gap-8 lg:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div>
          <div className="flex flex-col items-start gap-4 mb-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-green-700"
            >
              <span className="text-lg">←</span>
              Back to home
            </Link>

            <span className="inline-flex px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium shadow-sm">
              Studio Notes
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight text-slate-900">
            Field Notes
            <br />
            for Builders.
          </h1>

          <p className="mt-5 text-base sm:text-xl text-slate-600 leading-relaxed">
            Practical write-ups, experiments, and lessons learned while shipping
            real projects in public.
          </p>
        </div>

        <div className="rounded-[24px] sm:rounded-[28px] border border-slate-200 bg-white/90 p-4 sm:p-6 shadow-[0_30px_70px_-45px_rgba(15,23,42,0.5)]">
          <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
            Quick Stats
          </div>
          <div className="mt-4 sm:mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-slate-900">
                {totalBlogs}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500">Articles</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-slate-900">
                {categoryCount}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500">Categories</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold text-slate-900">
                {filteredBlogs.length}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500">Results</div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-green-50 via-yellow-50 to-blue-50 p-4 text-sm text-slate-600">
            Tip: Use search to filter by title, category, or tags.
          </div>
        </div>
      </div>
    </div>
  </section>

  {/* SEARCH + CONTENT */}

  <section className="pb-20 sm:pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-4 sm:p-6 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.45)]">
        <div className="flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex-1">
            <div className="relative">
              <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </span>

              <input
                type="text"
                placeholder="Search articles, categories, or tags..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
                className="
                  w-full
                  p-4 sm:p-5
                  pl-12
                  rounded-2xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  outline-none
                  focus:ring-2
                  focus:ring-green-500/40
                "
              />
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`
                  px-4 py-2 rounded-full border transition
                  ${
                    selectedCategory === category
                      ? "bg-green-600 text-white border-green-600 shadow-[0_12px_30px_-18px_rgba(22,163,74,0.8)]"
                      : "bg-white text-slate-700 border-slate-200 hover:border-green-300 hover:text-green-700"
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] items-start">
        <div className="space-y-12">

          {featuredBlog && filteredBlogs.length > 1 && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
                    Featured Story
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">
                    Start here for a deep dive.
                  </h2>
                </div>
              </div>

              <div className="rounded-[30px] sm:rounded-[34px] bg-gradient-to-r from-green-200/40 via-yellow-100/50 to-blue-200/40 p-[1px] shadow-[0_30px_70px_-45px_rgba(22,163,74,0.6)]">
                <div className="bg-white rounded-[32px] overflow-hidden border border-slate-200">
                  <div className="grid lg:grid-cols-2">
                    <div>
                      {featuredBlog.coverImage ? (
                        <img
                          src={getImageUrl(
                            featuredBlog.coverImage
                          )}
                          alt={featuredBlog.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="h-full min-h-[260px] bg-gradient-to-br from-green-100 via-blue-50 to-yellow-50 flex items-center justify-center text-7xl">
                          🚀
                        </div>
                      )}
                    </div>

                    <div className="p-6 sm:p-10 flex flex-col justify-center">
                      <span className="text-green-600 font-medium mb-4">
                        Featured Article
                      </span>

                      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
                        {featuredBlog.title}
                      </h2>

                      <p className="text-slate-600 mb-6">
                        {featuredBlog.excerpt}
                      </p>

                      <div className="text-sm text-slate-500 mb-8">
                        {calculateReadingTime(
                          featuredBlog.content
                        )}
                      </div>

                      <Link
                        to={`/blog/${featuredBlog.slug}`}
                        className="inline-flex w-fit bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl shadow-[0_12px_30px_-18px_rgba(22,163,74,0.8)]"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
                  Latest Posts
                </div>
                <h2 className="text-3xl font-bold text-slate-900">
                  Fresh ideas, shipped weekly.
                </h2>
              </div>
              <div className="text-sm text-slate-500">
                Showing {gridBlogs.length} articles
              </div>
            </div>

            {gridBlogs.length === 0 ? (
              <div className="text-center py-24">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">
                  No Articles Found
                </h2>
                <p className="text-slate-500">
                  Try a different search term.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                {gridBlogs.map((blog) => (
                  <Link
                    key={blog.$id}
                    to={`/blog/${blog.slug}`}
                    className="
                      group
                      relative
                      bg-white
                      rounded-3xl
                      border
                      border-slate-200
                      overflow-hidden
                      shadow-[0_20px_45px_-35px_rgba(15,23,42,0.45)]
                      hover:shadow-[0_30px_60px_-35px_rgba(15,23,42,0.55)]
                      hover:-translate-y-2
                      transition-all
                      duration-300
                      before:absolute
                      before:inset-x-0
                      before:top-0
                      before:h-1
                      before:bg-gradient-to-r
                      before:from-green-500
                      before:via-yellow-400
                      before:to-blue-500
                      before:opacity-0
                      before:transition
                      group-hover:before:opacity-100
                    "
                  >
                    {blog.coverImage ? (
                      <img
                        src={getImageUrl(blog.coverImage)}
                        alt={blog.title}
                        className="w-full h-56 object-cover"
                      />
                    ) : (
                      <div className="h-56 bg-gradient-to-br from-green-100 via-blue-50 to-yellow-50 flex items-center justify-center text-6xl">
                        🚀
                      </div>
                    )}

                    <div className="p-6">
                      <span className="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm mb-4">
                        {blog.category}
                      </span>

                      <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-600 transition">
                        {blog.title}
                      </h2>

                      <div className="text-sm text-slate-500 mb-4">
                        {calculateReadingTime(blog.content)}
                      </div>

                      <p className="text-slate-600 line-clamp-3">
                        {blog.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="hidden lg:block lg:sticky lg:top-24">
          <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_30px_60px_-40px_rgba(15,23,42,0.5)]">
            <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
              Browse Themes
            </div>
            <div className="mt-4 text-xl font-bold text-slate-900">
              Start with a topic that matches your build.
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {topCategories.length > 0 ? (
                topCategories.map((category) => (
                  <span
                    key={category}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-blue-500" />
                    {category}
                  </span>
                ))
              ) : (
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600">
                  Add your first category to highlight it here.
                </span>
              )}
            </div>
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-green-50 via-yellow-50 to-blue-50 p-5 text-sm text-slate-600">
              Tip: Use search to filter by title, category, or tags.
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>

</div>

);
};

export default Blogs;
