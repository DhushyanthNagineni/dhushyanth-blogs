import MainLayout from "../layouts/MainLayout";

import Container from "../components/ui/Container";
import BlogCard from "../components/blog/BlogCard";

const Home = () => {
  return (
    <MainLayout>

      {/* HERO SECTION */}

<section className="relative overflow-hidden py-32">

  {/* Background Blobs */}

  <div className="absolute top-20 left-20 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-30" />

  <div className="absolute right-10 top-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30" />

  <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-30" />

  <Container>

    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">

      {/* LEFT */}

      <div>

        <div className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-700 font-medium mb-8">
          Student Developer • Builder • Learner
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95] text-slate-900">

          Building
          <br />

          Projects.

          <br />

          Sharing
          <br />

          Knowledge.

          <br />

          <span className="text-green-600">
            Growing Publicly.
          </span>

        </h1>

        <p className="mt-8 text-xl text-slate-600 leading-relaxed max-w-2xl">

          Hi, I'm Dhushyanth 👋

          <br />
          <br />

          I use this blog to document projects,
          share coding knowledge,
          explore new technologies,
          and track my growth as a software developer.

        </p>

        <div className="flex gap-4 mt-10">

          <a
            href="/blogs"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-2xl font-medium transition"
          >
            Read Blogs
          </a>

          <a
            href="https://dhushyanthnagineni.github.io/Myportfolio/"
            className="bg-white border border-slate-200 hover:bg-slate-50 px-8 py-4 rounded-2xl font-medium transition"
          >
            <span className="text-slate-700 green-600">Visit Profile</span>
          </a>

        </div>

      </div>

      {/* RIGHT */}

      <div className="relative">

        <div className="bg-white rounded-[32px] shadow-xl border border-slate-400 p-8 max-w-md mx-auto">

          {/* <div className="w-28 h-28 rounded-full bg-gradient-to-r from-green-500 to-blue-500 mb-6" /> */}
          <img src="https://dhushyanthnagineni.github.io/Myportfolio/image-for-web.jpg" alt="Dhushyanth" className="w-40 h-40 rounded-full mb-6" />

          <h3 className="text-3xl font-bold text-slate-900">
            Dhushyanth
          </h3>

          <p className="text-slate-500 mt-2">
            Student Developer
          </p>

          <div className="grid grid-cols-2 gap-3 mt-8">

            <div className="bg-green-50 rounded-xl p-3 text-center font-medium text-green-700">
              Python
            </div>

            <div className="bg-blue-50 rounded-xl p-3 text-center font-medium text-blue-700">
              React
            </div>

            <div className="bg-yellow-50 rounded-xl p-3 text-center font-medium text-yellow-700">
              Flask
            </div>

            <div className="bg-green-50 rounded-xl p-3 text-center font-medium text-green-700">
              Appwrite
            </div>

          </div>

          <div className="mt-8 bg-slate-50 rounded-2xl p-5">

            <div className="text-sm text-slate-500">
              Current Focus
            </div>

            <div className="font-semibold text-slate-900 mt-2">
              Building Full Stack Applications
            </div>

          </div>

        </div>

        {/* Floating Cards */}

        <div className="absolute -left-1 top-1 bg-white shadow-lg rounded-2xl px-4 py-3 border border-slate-200">
          <span className="text-green-600"> Building in Public</span>
        </div>

        <div className="absolute -right-4 bottom-16 bg-white shadow-lg rounded-2xl px-4 py-3 border border-slate-200">
          <span className="text-blue-600">Learning Daily</span>
        </div>

      </div>

    </div>

  </Container>

</section>
      {/* STATS */}

<section className="pb-24">

  <Container>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center">

        <h3 className="text-5xl font-bold text-green-600">
          10+
        </h3>

        <p className="text-slate-600 mt-3">
          Projects Built
        </p>

      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center">

        <h3 className="text-5xl font-bold text-blue-600">
          20+
        </h3>

        <p className="text-slate-600 mt-3">
          Articles Written
        </p>

      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center">

        <h3 className="text-5xl font-bold text-yellow-600">
          3+
        </h3>

        <p className="text-slate-600 mt-3">
          Technologies Explored
        </p>

      </div>

    </div>

  </Container>

</section>

      {/* ABOUT SECTION */}

      <section className="py-24 bg-slate-50">

        <Container>

          <div className="max-w-4xl mx-auto text-center">

            <h2 className="text-4xl font-bold text-slate-900 mb-8">
              Who Am I?
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed">

              I'm a student developer passionate about
              Python, Flask, Machine Learning,
              Full Stack Development, Open Source,
              and building useful software.

            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-10">

              <span className="px-4 py-2 rounded-full bg-green-100 text-green-700">
                Python
              </span>

              <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700">
                Flask
              </span>

              <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700">
                Machine Learning
              </span>

              <span className="px-4 py-2 rounded-full bg-green-100 text-green-700">
                Full Stack
              </span>

              <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700">
                Open Source
              </span>

            </div>

          </div>

        </Container>

      </section>

      {/* FEATURED BLOGS */}

      <section className="py-24" id="contact">

        <Container>

          <div className="text-center mb-16">

            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Featured Articles
            </h2>

            <p className="text-slate-600">
              Tutorials, project logs, experiments, and lessons
              from my development journey.
            </p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            <BlogCard />
            <BlogCard />
            <BlogCard />

          </div>

          <div className="mt-12 flex justify-center">
            <a
              href="/blogs"
              className="inline-flex items-center justify-center rounded-2xl bg-green-600 px-8 py-4 text-white font-medium shadow-[0_12px_30px_-18px_rgba(22,163,74,0.8)] hover:bg-green-700"
            >
              View All Blogs
            </a>
          </div>

        </Container>

      </section>

      {/* LEARNING JOURNEY */}

      <section className="py-24 bg-slate-50">

        <Container>

          <div className="grid md:grid-cols-3 gap-8">

  <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 hover:-translate-y-2 transition">

    <div className="text-green-600 text-4xl font-bold mb-4">
      2024
    </div>

    <h3 className="font-bold text-xl mb-3">
      Started Programming
    </h3>

    <p className="text-slate-600">
      Learned Python, Flask and web development fundamentals.
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 hover:-translate-y-2 transition">

    <div className="text-blue-600 text-4xl font-bold mb-4">
      2025
    </div>

    <h3 className="font-bold text-xl mb-3">
      AI & Open Source
    </h3>

    <p className="text-slate-600">
      Built machine learning projects and explored open source.
    </p>

  </div>

  <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 hover:-translate-y-2 transition">

    <div className="text-yellow-600 text-4xl font-bold mb-4">
      2026
    </div>

    <h3 className="font-bold text-xl mb-3">
      Full Stack Journey
    </h3>

    <p className="text-slate-600">
      Building scalable applications and documenting everything publicly.
    </p>

  </div>

</div>

        </Container>

      </section>

      {/* CONTACT */}

      <section className="py-24">

        <Container>

          <div className="rounded-[36px] border border-slate-200 bg-white px-8 py-12 shadow-[0_30px_60px_-45px_rgba(15,23,42,0.4)]">

            <div className="max-w-3xl">

              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Contact
              </h2>

              <p className="text-slate-600 mb-10">
                Want to collaborate or discuss a project? Reach out anytime.
              </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="text-sm text-slate-500 mb-2">Email</div>
                <div className="text-lg font-semibold text-slate-900">
                  dhushyanth.nmd06@gmail.com
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="text-sm text-slate-500 mb-2">Availability</div>
                <div className="text-lg font-semibold text-slate-900">
                  Open to collaborations
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="text-sm text-slate-500 mb-2">Location</div>
                <div className="text-lg font-semibold text-slate-900">
                  Bengaluru, India
                </div>
              </div>

            </div>

          </div>

        </Container>

      </section>

      {/* FOOTER */}

      <footer className="border-t border-slate-200">

        <Container>

          <div className="py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">

            <div>© 2026 Dhushyanth. All rights reserved.</div>

            <div className="flex flex-wrap items-center gap-6">
              <a href="/blogs" className="hover:text-green-700">Blogs</a>
              <a href="#about" className="hover:text-green-700">About</a>
              <a href="#contact" className="hover:text-green-700">Contact</a>
            </div>

            <div className="flex items-center gap-5">
              <a
                href="https://www.linkedin.com/in/dhushyanth-m-aa7638283/"
                className="hover:text-green-700"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/dhushyanth.06/"
                className="hover:text-green-700"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
              <a
                href="https://x.com"
                className="hover:text-green-700"
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
            </div>

          </div>

        </Container>

      </footer>

    </MainLayout>
  );
};

export default Home;