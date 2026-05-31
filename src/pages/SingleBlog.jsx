import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import { getBlogBySlug } from "../services/blogService";
import { getImageUrl } from "../services/storageService";
import { calculateReadingTime } from "../utils/readingTime";

const SingleBlog = () => {
  const { slug } = useParams();

  const [blog, setBlog] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    loadBlog();
  }, []);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;

      const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress =
        (scrollTop / documentHeight) * 100;

      setScrollProgress(progress);
    };

    window.addEventListener(
      "scroll",
      updateScrollProgress
    );

    return () =>
      window.removeEventListener(
        "scroll",
        updateScrollProgress
      );
  }, []);

  const loadBlog = async () => {
    try {
      const response = await getBlogBySlug(slug);

      setBlog(response);
    } catch (error) {
      console.error(error);
    }
  };

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Loading...
      </div>
    );
  }

  const readingTime = calculateReadingTime(
    blog.content || ""
  );

  return (
    <div className="bg-white">
      <div
        className="fixed top-0 left-0 h-1 bg-green-500 z-50 transition-all duration-150"
        style={{
          width: `${scrollProgress}%`,
        }}
      />

      <section className="relative overflow-hidden py-12 sm:py-16 bg-[radial-gradient(60%_60%_at_20%_10%,rgba(34,197,94,0.16),transparent_60%),radial-gradient(50%_50%_at_85%_20%,rgba(59,130,246,0.16),transparent_60%),radial-gradient(40%_40%_at_70%_90%,rgba(250,204,21,0.14),transparent_55%)]">
        <div className="absolute top-12 left-10 h-64 w-64 rounded-full bg-green-200 blur-3xl opacity-20" />
        <div className="absolute right-10 top-10 h-72 w-72 rounded-full bg-blue-200 blur-3xl opacity-20" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col items-start gap-4">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-green-700"
            >
              <span className="text-lg">←</span>
              Back to blogs
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full bg-green-100 text-green-700 px-4 py-2 text-sm font-medium shadow-sm">
              <span className="h-2 w-2 rounded-full bg-gradient-to-r from-green-500 via-yellow-400 to-blue-500" />
              {blog.category || "General"}
            </div>
          </div>

          <h1 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900">
            {blog.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
              {readingTime}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1">
              {blog.category}
            </span>
          </div>

          {blog.excerpt && (
            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed">
              {blog.excerpt}
            </p>
          )}
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] items-start">
            <div>
              {blog.coverImage && (
                <div className="mb-10 rounded-[28px] border border-slate-200 bg-white p-2 shadow-[0_30px_70px_-50px_rgba(15,23,42,0.5)]">
                  <img
                    src={getImageUrl(blog.coverImage)}
                    alt={blog.title}
                    className="w-full h-64 sm:h-80 object-cover rounded-[22px]"
                  />
                </div>
              )}

              <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-10 shadow-[0_30px_60px_-50px_rgba(15,23,42,0.45)]">
                <article className="prose prose-slate max-w-none">
                  <ReactMarkdown
                    components={{
                      code({
                        inline,
                        className,
                        children,
                        ...props
                      }) {
                        const match =
                          /language-(\w+)/.exec(
                            className || ""
                          );

                        return !inline && match ? (
                          <SyntaxHighlighter
                            style={oneDark}
                            language={match[1]}
                            PreTag="div"
                            {...props}
                          >
                            {String(children).replace(
                              /\n$/,
                              ""
                            )}
                          </SyntaxHighlighter>
                        ) : (
                          <code
                            className={className}
                            {...props}
                          >
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {blog.content || ""}
                  </ReactMarkdown>
                </article>
              </div>
            </div>

            <aside className="hidden lg:block lg:sticky lg:top-24">
              <div className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.45)]">
                <div className="text-sm font-semibold text-slate-500 uppercase tracking-[0.2em]">
                  Article Details
                </div>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-slate-500">Reading time</span>
                    <span className="font-semibold text-slate-900">{readingTime}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-slate-500">Category</span>
                    <span className="font-semibold text-slate-900">
                      {blog.category || "General"}
                    </span>
                  </div>
                </div>
                {blog.excerpt && (
                  <div className="mt-5 rounded-2xl bg-gradient-to-r from-green-50 via-yellow-50 to-blue-50 p-4 text-sm text-slate-600">
                    {blog.excerpt}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SingleBlog;  