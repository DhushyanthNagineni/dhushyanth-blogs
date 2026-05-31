const BlogCard = () => {
  return (
    <article
      className="
        group
        bg-white
        rounded-3xl
        border
        border-slate-200
        overflow-hidden
        shadow-sm
        hover:shadow-xl
        hover:-translate-y-2
        transition-all
        duration-500
      "
    >

      <div className="h-56 bg-gradient-to-br from-green-100 via-blue-50 to-yellow-50" />

      <div className="p-6">

        <span
          className="
            inline-flex
            px-3
            py-1
            rounded-full
            bg-green-100
            text-green-700
            text-sm
            font-medium
            mb-4
          "
        >
          React
        </span>

        <h3
          className="
            text-2xl
            font-bold
            text-slate-900
            mb-3
            group-hover:text-green-600
            transition-colors
          "
        >
          Building My Developer Blog
        </h3>

        <div className="flex items-center gap-3 text-sm text-slate-500 mb-4">
          <span>5 min read</span>
          <span>•</span>
          <span>May 2026</span>
        </div>

        <p className="text-slate-600 leading-relaxed">
          Sharing lessons learned while building a modern
          blogging platform using React, Appwrite and Tailwind.
        </p>

      </div>

    </article>
  );
};

export default BlogCard;