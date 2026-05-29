import { useState } from "react";
import { uploadImage } from "../services/storageService";
import { createBlog } from "../services/blogService";
const CreateBlog = () => {
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState(null);
  
  const generateSlug = (title) => {
  return title
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-");
};

  const handlePublish = async () => {
  try {
    if (!coverImage) {
      alert("Please select a cover image");
      return;
    }

    const uploadedFile = await uploadImage(
      coverImage
    );

    const blogData = {
      title,
      slug: generateSlug(title),
      excerpt,
      content,
      coverImage: uploadedFile.$id,
      category,
      tags,
      published: 'true',
      $createdAt: new Date().toISOString(),
    };

    const blog = await createBlog(blogData);

    console.log(blog);

    alert("Blog published successfully!");

  } catch (error) {
    console.error(error);
    alert(error.message);
  }
};

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8 text-white">
        Create Blog
      </h1>

      <div className="space-y-5">

        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white"
        />

        <input
          type="text"
          placeholder="Excerpt"
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white"
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white"
        />

        <input
          type="text"
          placeholder="Tags (react,javascript,node)"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white"
        />

        <input
          type="file"
          onChange={(e) => setCoverImage(e.target.files[0])}
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white"
        />

        <textarea
          placeholder="Write your blog content here..."
          rows="12"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-4 rounded-xl bg-black/30 border border-white/10 text-white"
        />

        <button
          onClick={handlePublish}
          className="bg-green-500 hover:bg-green-400 text-black px-6 py-3 rounded-xl font-semibold transition-all"
        >
          Publish Blog
        </button>

      </div>
    </div>
  );
};

export default CreateBlog;