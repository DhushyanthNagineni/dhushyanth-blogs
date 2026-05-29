import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getBlogs } from "../services/blogService";
import { getImageUrl } from "../services/storageService";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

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

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-5xl font-bold mb-10">
        All Blogs
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {blogs.map((blog) => (

          <div
            key={blog.$id}
            className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden"
          >

                        <img
            src={getImageUrl(blog.coverImage)}
            alt={blog.title}
            className="w-full h-48 object-cover"
            />

            <div className="p-6">

              <div className="text-green-400 text-sm mb-3">
                {blog.category}
              </div>

              <h2 className="text-2xl font-bold mb-3">
                {blog.title}
              </h2>

              <p className="text-zinc-400 mb-5">
                {blog.excerpt}
              </p>

              <Link
                to={`/blog/${blog.slug}`}
                className="text-green-400 hover:text-green-300"
              >
                Read More →
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Blogs;