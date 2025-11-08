import Head from "next/head";
import projects from "../../data/projects.json";

export default function Project({project}) {
  if (!project) return <div className="p-6">Project not found</div>;
  return (
    <>
      <Head>
        <title>{project.title} — Nofel Ahmed</title>
      </Head>
      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <main className="container px-6 py-12">
          <article className="bg-white rounded-2xl p-6 shadow-sm">
            <h1 className="text-2xl font-bold">{project.title}</h1>
            <p className="mt-2 text-sm text-gray-500">{project.tag}</p>
            <p className="mt-4 text-gray-700">{project.short}</p>
            <div className="mt-6">
              <a href={"/summaries/" + project.slug + ".pdf"} className="underline">Download one-page PDF</a>
            </div>
          </article>
        </main>
      </div>
    </>
  );
}

export async function getStaticPaths() {
  const slugs = projects.map(p => ({ params: { slug: p.slug }}));
  return { paths: slugs, fallback: false };
}

export async function getStaticProps({ params }) {
  const project = projects.find(p => p.slug === params.slug);
  return { props: { project } };
}
