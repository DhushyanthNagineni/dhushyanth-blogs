const BlogCard = () => {
  return (
    <article
      className="
        group
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        overflow-hidden
        hover:border-green-500/30
        transition-all
        duration-500
        hover:-translate-y-2
      "
    >

      <div className="h-52 bg-gradient-to-br from-green-500/20 to-black" />

      <div className="p-6">

        <div className="flex items-center gap-3 text-sm text-zinc-400 mb-4">
          <span>React</span>
          <span>•</span>
          <span>5 min read</span>
        </div>

        <h3 className="text-2xl font-semibold mb-4 group-hover:text-green-400 transition-colors">
          Building My Developer Journey Platform
        </h3>

        <p className="text-zinc-400 leading-relaxed">
          Documenting the process of building a modern blogging
          platform using React, Node.js, and Appwrite.
        </p>

      </div>

    </article>
  );
};

export default BlogCard;