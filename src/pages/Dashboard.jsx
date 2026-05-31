import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  getBlogs,
  deleteBlog
} from "../services/blogService";
import { getImageUrl } from "../services/storageService";
import { logoutUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";


const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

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

      setBlogs((prevBlogs) =>
        prevBlogs.filter(
          (blog) => blog.$id !== blogId
        )
      );

      alert("Blog deleted!");
    } catch (error) {
      console.error(error);

      alert(error.message);
    }
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      await logoutUser();
      setUser(null);
      navigate("/");
    } catch (error) {
      console.error(error);
      alert(error.message || "Logout failed");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="border-b border-slate-200 bg-[radial-gradient(60%_60%_at_10%_10%,rgba(34,197,94,0.12),transparent_60%),radial-gradient(40%_40%_at_90%_0%,rgba(59,130,246,0.12),transparent_60%)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                Admin
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
                Dashboard
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/create-blog"
                className="inline-flex items-center justify-center rounded-xl bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_-18px_rgba(22,163,74,0.8)] hover:bg-green-700"
              >
                Create Blog
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 hover:text-green-700 disabled:opacity-60"
              >
                {isLoggingOut ? "Logging out..." : "Log out"}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {blogs.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)]">
              No blogs yet. Create your first post.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                <div
                  key={blog.$id}
                  className="rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_20px_50px_-35px_rgba(15,23,42,0.35)]"
                >
                  {blog.coverImage ? (
                    <img
                      src={getImageUrl(blog.coverImage)}
                      alt={blog.title}
                      className="w-full h-44 object-cover rounded-2xl mb-4"
                    />
                  ) : (
                    <div className="h-44 rounded-2xl mb-4 bg-gradient-to-br from-green-100 via-yellow-50 to-blue-100 flex items-center justify-center text-4xl">
                      ✍️
                    </div>
                  )}

                  <div className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    {blog.category || "General"}
                  </div>

                  <h2 className="mt-3 text-xl font-semibold text-slate-900">
                    {blog.title}
                  </h2>

                  <p className="mt-2 text-sm text-slate-500 line-clamp-3">
                    {blog.excerpt}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link
                      to={`/edit-blog/${blog.$id}`}
                      className="inline-flex items-center justify-center rounded-xl border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(blog.$id)}
                      className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;