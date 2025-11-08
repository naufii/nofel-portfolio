import Head from "next/head";
import Link from "next/link";
import projects from "../data/projects.json";

export default function Home() {
  return (
    <>
      <Head>
        <title>Nofel Ahmed — Portfolio</title>
      </Head>
      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <header className="bg-white border-b">
          <div className="container px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-xl font-extrabold">Nofel Ahmed</h1>
              <p className="text-xs text-gray-500">B.Tech — ECE (2022–2026) • Placement Rep • NIT Puducherry</p>
            </div>
            <nav className="flex items-center gap-4 text-sm">
              <a href="#projects" className="hover:underline">Projects</a>
              <a href="#about" className="hover:underline">About</a>
              <a href="#contact" className="hover:underline">Contact</a>
              <a href="/resume.pdf" className="ml-4 px-3 py-1 rounded-md border text-sm font-medium" target="_blank" rel="noopener noreferrer">Download Resume</a>
            </nav>
          </div>
        </header>

        <main className="container px-6 py-12">
          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h2 className="text-4xl font-bold leading-tight">VLSI, Device Modelling & Embedded ML</h2>
              <p className="mt-4 text-gray-700">Electronics & Communication student with memristive device modelling, reservoir computing, VLSI flows, and embedded prototyping.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="inline-block rounded-lg px-4 py-2 bg-black text-white text-sm font-medium">See projects</a>
                <a href="mailto:naufilahmed324@gmail.com" className="inline-block rounded-lg px-4 py-2 border text-sm">Email</a>
                <a href="https://www.linkedin.com/in/nofel-ahmed" className="inline-block rounded-lg px-4 py-2 border text-sm" target="_blank" rel="noreferrer">LinkedIn</a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="w-44 h-44 rounded-2xl bg-gradient-to-br from-gray-200 to-white flex items-center justify-center shadow">
                <span className="text-lg font-semibold text-gray-700">Nofel</span>
              </div>
            </div>
          </section>

          <section id="projects" className="mt-14">
            <h3 className="text-2xl font-bold">Selected Projects</h3>
            <div className="mt-6 grid gap-6">
              {projects.map(p => (
                <article key={p.slug} className="rounded-2xl bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <h4 className="text-lg font-semibold">{p.title}</h4>
                      <div className="mt-1 text-sm text-gray-500">{p.tag}</div>
                      <p className="mt-3 text-gray-700 leading-relaxed">{p.short}</p>
                      <div className="mt-3">
                        <Link href={`/projects/${p.slug}`}><a className="text-sm underline">Read more</a></Link>
                        {p.repo && <a href={p.repo} className="ml-3 text-sm underline" target="_blank" rel="noreferrer">GitHub</a>}
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col items-end gap-2">
                      <a href={`/summaries/${p.slug}.pdf`} className="text-sm underline" target="_blank" rel="noreferrer">One-page PDF</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="contact" className="mt-14">
            <h3 className="text-2xl font-bold">Get in touch</h3>
            <p className="mt-2 text-gray-700">Email: <a href="mailto:naufilahmed324@gmail.com" className="underline">naufilahmed324@gmail.com</a></p>
          </section>
        </main>
      </div>
    </>
  );
}
