import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">

        <Link
          to="/"
          className="text-2xl sm:text-3xl font-bold text-slate-900"
        >
          BLOG
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6 text-slate-700 font-medium text-sm sm:text-base">

          <Link
            to="/"
            className="hover:text-green-600 transition"
          >
            Home
          </Link>

          <Link
            to="/blogs"
            className="hover:text-green-600 transition"
          >
            Blogs
          </Link>

          <Link
            to="/about"
            className="hover:text-green-600 transition"
          >
            About
          </Link>

        </nav>

        

      </div>

    </header>
  );
};

export default Navbar;