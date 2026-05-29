import MainLayout from "../layouts/MainLayout";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

import SectionTitle from "../components/common/SectionTitle";
import BlogCard from "../components/blog/BlogCard";

const Home = () => {
  return (
    <MainLayout>

      {/* HERO */}

      <section className="pt-28 pb-24">

        <Container>

          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 text-green-300 text-sm mb-6">
              Building in public
            </div>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-tight">

              Learn.
              Build.
              Share.

              <span className="block text-green-400">
                Publicly.
              </span>

            </h1>

            <p className="mt-8 text-zinc-400 text-xl max-w-2xl leading-relaxed">
              A premium developer journal where I document projects,
              share coding knowledge, and track my growth journey.
            </p>

            <div className="flex gap-4 mt-10">
              <Button>Explore Blogs</Button>
              <Button variant="secondary">
                View Projects
              </Button>
            </div>

          </div>

        </Container>

      </section>

      {/* FEATURED BLOGS */}

      <section className="pb-24">

        <Container>

          <SectionTitle
            badge="Featured Posts"
            title="Latest Learning Journey"
            description="Thoughts, tutorials, experiments, and development logs from my programming journey."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            <BlogCard />
            <BlogCard />
            <BlogCard />

          </div>

        </Container>

      </section>

    </MainLayout>
  );
};

export default Home;