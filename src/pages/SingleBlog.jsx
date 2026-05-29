import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getBlogBySlug } from "../services/blogService";
import { getImageUrl } from "../services/storageService";
import ReactMarkdown from "react-markdown";


const SingleBlog = () => {

  const { slug } = useParams();

  const [blog, setBlog] = useState(null);

  useEffect(() => {
    loadBlog();
  }, []);

  const loadBlog = async () => {
    try {

      const response =
        await getBlogBySlug(slug);

      setBlog(response);

    } catch (error) {
      console.error(error);
    }
  };

  if (!blog) {
    return (
      <div className="p-10">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">

      <div className="mb-4 text-green-400">
        {blog.category}
      </div>

      <h1 className="text-5xl font-bold mb-6">
        {blog.title}
      </h1>

      <p className="text-zinc-400 mb-8">
        {blog.excerpt}
      </p>

      <img
  src={getImageUrl(blog.coverImage)}
  alt={blog.title}
  className="w-full h-80 object-cover rounded-3xl mb-10"
/>

      <article className="prose prose-invert max-w-none">

        <ReactMarkdown>
          {blog.content}
        </ReactMarkdown>    
      </article>

    </div>
  );
};

export default SingleBlog;