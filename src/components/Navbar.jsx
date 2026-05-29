import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-white/10 bg-black/20">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <Link
          to="/"
          className="text-2xl font-bold tracking-tight"
        >
          <span className="text-green-400">Dev</span>Journey
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm text-zinc-300">
          <Link to="/">Home</Link>
          <Link to="/blogs">Blogs</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>

        <button className="bg-green-500 hover:bg-green-400 transition-all duration-300 px-5 py-2 rounded-xl text-sm font-medium text-black">
          Login
        </button>

      </div>
    </header>
  );
};

export default Navbar;