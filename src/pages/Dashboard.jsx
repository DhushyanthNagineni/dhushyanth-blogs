import { useEffect, useState } from "react";
// import { getBlogs } from "../services/blogService";
import { Link } from "react-router-dom";
import {
  getBlogs,
  deleteBlog
} from "../services/blogService";
import { getImageUrl } from "../services/storageService";


const Dashboard = () => {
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
  const handleDelete = async (blogId) => {

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this blog?"
  );

  if (!confirmDelete) return;

  try {

    await deleteBlog(blogId);

    setBlogs(
      blogs.filter(
        (blog) => blog.$id !== blogId
      )
    );

    alert("Blog deleted!");

  } catch (error) {

    console.error(error);

    alert(error.message);
  }
};

  return (
    <div className="max-w-6xl mx-auto p-8">

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>
      </div>

      <div className="grid gap-6">

        {blogs.map((blog) => (

  <div
    key={blog.$id}
    className="border border-white/10 rounded-2xl p-6 bg-white/5"
  >
<img
  src={getImageUrl(blog.coverImage)}
  alt={blog.title}
  className="w-full h-48 object-cover rounded-xl mb-4"
/>
    <h2 className="text-2xl font-semibold">
      {blog.title}
    </h2>

    <p className="text-zinc-400 mt-2">
      {blog.excerpt}
    </p>

    <div className="mt-4 text-sm text-green-400">
      {blog.category}
    </div>

    <div className="flex gap-3 mt-4">

  <Link
    to={`/edit-blog/${blog.$id}`}
    className="bg-blue-500 px-4 py-2 rounded-lg"
  >
    Edit
  </Link>

  <button
    onClick={() => handleDelete(blog.$id)}
    className="bg-red-500 px-4 py-2 rounded-lg"
  >
    Delete
  </button>

</div>
    

  </div>

))}
        

      </div>

    </div>
  );
};

export default Dashboard;