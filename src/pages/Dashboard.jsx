import { useEffect, useState } from "react";
import { getBlogs } from "../services/blogService";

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

            <h2 className="text-2xl font-semibold">
              {blog.title}
            </h2>

            <p className="text-zinc-400 mt-2">
              {blog.excerpt}
            </p>

            <div className="mt-4 text-sm text-green-400">
              {blog.category}
            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default Dashboard;