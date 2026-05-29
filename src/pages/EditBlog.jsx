import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  getBlogById,
  updateBlog,
} from "../services/blogService";

const EditBlog = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    loadBlog();
  }, []);

  const loadBlog = async () => {
    try {

      const blog = await getBlogById(id);

      setTitle(blog.title);
      setExcerpt(blog.excerpt);
      setCategory(blog.category);
      setTags(blog.tags);
      setContent(blog.content);

    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdate = async () => {
    try {

      await updateBlog(id, {
        title,
        excerpt,
        category,
        tags,
        content,
      });

      alert("Blog updated!");

      navigate("/dashboard");

    } catch (error) {

      console.error(error);

      alert(error.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Edit Blog
      </h1>

      <div className="space-y-5">

        <input
          type="text"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10"
        />

        <input
          type="text"
          value={excerpt}
          onChange={(e) =>
            setExcerpt(e.target.value)
          }
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10"
        />

        <input
          type="text"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10"
        />

        <input
          type="text"
          value={tags}
          onChange={(e) =>
            setTags(e.target.value)
          }
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10"
        />

        <textarea
          rows="12"
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10"
        />

        <button
          onClick={handleUpdate}
          className="bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-xl font-semibold"
        >
          Update Blog
        </button>

      </div>

    </div>
  );
};

export default EditBlog;