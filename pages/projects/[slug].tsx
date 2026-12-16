import React, { useEffect, useRef, useState } from "react";
import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import Head from "next/head";
import { PROJECTS, IProject } from "../../constants";

interface ProjectPageProps {
  project: IProject;
}

export default function ProjectDetailPage({ project }: ProjectPageProps) {
  const cs = project.caseStudy;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const playbackRate = project.videoSpeed ?? 2;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], .interactive-target"
      );
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <>
      <Head>
        <title>{project.name} | Alexandra Terán</title>
        <meta name="description" content={project.description} />
      </Head>

      {/* High-Contrast Custom Pointer Indicator for Dark Background */}
      {isVisible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50 transition-transform duration-75 ease-out"
          style={{
            transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          <div
            className={`rounded-full border transition-all duration-150 flex items-center justify-center ${
              isHoveringInteractive
                ? "w-10 h-10 border-emerald-300 bg-emerald-400/15"
                : "w-6 h-6 border-white/80 bg-white/10"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </div>
        </div>
      )}

      <main className="min-h-screen bg-[#0c0c0e] text-gray-100 px-6 md:px-16 lg:px-28 py-14">
        {/* Back Navigation */}
        <div className="max-w-5xl mx-auto mb-10">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/25 text-sm font-medium text-white hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
          >
            <span>← Back to Selected Works</span>
          </Link>
        </div>

        {/* Hero Header */}
        <header className="max-w-5xl mx-auto mb-12">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-gray-300 mb-3">
            <span>
              {project.type === "case-study"
                ? "HCI & UX Case Study"
                : "Frontend & UI Build"}
            </span>
            <span>•</span>
            <span>{project.timeline}</span>
          </div>

          <h1
            className="text-3xl md:text-5xl font-bold leading-tight mb-4"
            style={{ color: "#ffffff" }}
          >
            {project.name}
          </h1>

          <p className="text-lg text-gray-200 max-w-3xl mb-6">
            {project.description}
          </p>

          {/* Meta Grid & Action Links */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-y border-white/15 py-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-300">
                Role
              </p>
              <p className="text-sm font-medium text-white mt-1">
                {project.role}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-300">
                Tools & Stack
              </p>
              <p className="text-sm font-medium text-white mt-1 capitalize">
                {project.tech.join(" · ")}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-white text-black text-sm font-semibold hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
                >
                  Live Prototype ↗
                </a>
              )}
              {project.figmaUrl && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full border border-white/25 text-white/90 hover:bg-white/10 text-sm transition"
                >
                  Figma File ↗
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/25 text-sm font-medium text-white hover:border-white hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-300 transition"
                >
                  GitHub Repo ↗
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Main Hero Preview Image / Video */}
        <section className="max-w-5xl mx-auto mb-16">
          <div
            className="rounded-2xl overflow-hidden p-4 md:p-8 border border-white/15"
            style={{
              background: `linear-gradient(135deg, ${project.gradient[0]}, ${project.gradient[1]})`,
            }}
          >
            {project.videoUrl ? (
              <video
                ref={(el) => {
                  videoRef.current = el;
                  if (el) el.playbackRate = playbackRate;
                }}
                src={project.videoUrl}
                autoPlay
                loop
                muted
                playsInline
                controls
                onLoadedMetadata={(e) => {
                  e.currentTarget.playbackRate = playbackRate;
                }}
                className="w-full h-auto rounded-xl shadow-2xl object-cover"
              />
            ) : (
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-auto rounded-xl shadow-2xl object-cover"
              />
            )}
          </div>
        </section>

        {/* CASE STUDY TEMPLATE */}
        {cs ? (
          <div className="max-w-5xl mx-auto space-y-16">
            {/* 1. Problem, Solution & Innovation Angle */}
            <section className="grid md:grid-cols-2 gap-8">
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/15">
                <h2
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: "#d1d5db" }}
                >
                  01 · The Problem
                </h2>
                <p className="text-gray-100 leading-relaxed">{cs.problem}</p>
              </div>

              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/15">
                <h2
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: "#d1d5db" }}
                >
                  02 · The Solution
                </h2>
                <p className="text-gray-100 leading-relaxed">{cs.solution}</p>
              </div>
            </section>

            {cs.innovationAngle && (
              <section className="p-6 md:p-8 rounded-2xl bg-emerald-950/40 border border-emerald-400/35">
                <h2
                  className="text-xs uppercase tracking-widest mb-2"
                  style={{ color: "#6ee7b7" }}
                >
                  Product & Innovation Angle
                </h2>
                <p className="text-gray-100 leading-relaxed">
                  {cs.innovationAngle}
                </p>
              </section>
            )}

            {/* 2. UX Research Takeaways */}
            <section>
              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: "#ffffff" }}
              >
                UX Research & Key Insights
              </h2>
              <p className="text-sm text-gray-300 mb-6">
                {cs.researchSummary.participants}
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {cs.researchSummary.keyFindings.map((finding, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-white/[0.04] border border-white/15 text-gray-100 text-sm leading-relaxed"
                  >
                    <span className="font-semibold text-emerald-300 mr-2">
                      0{idx + 1}.
                    </span>
                    {finding}
                  </div>
                ))}
              </div>
            </section>

            {/* 3. User Personas */}
            <section>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "#ffffff" }}
              >
                Target User Personas
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {cs.personas.map((persona, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white/[0.04] border border-white/15 space-y-3"
                  >
                    <div>
                      <h3
                        className="text-lg font-semibold"
                        style={{ color: "#ffffff" }}
                      >
                        {persona.name}
                      </h3>
                      <p className="text-xs text-gray-300">
                        {persona.ageAndRole}
                      </p>
                    </div>
                    <p className="text-sm text-gray-200">
                      <strong className="text-white">Goal:</strong>{" "}
                      {persona.goal}
                    </p>
                    <p className="text-sm text-gray-200">
                      <strong className="text-white">Pain Point:</strong>{" "}
                      {persona.frustration}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. Information Architecture & Core User Flows */}
            <section>
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "#ffffff" }}
              >
                Core User Flows
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cs.coreFlows.map((flow) => (
                  <div
                    key={flow.step}
                    className="p-5 rounded-xl bg-white/[0.04] border border-white/15"
                  >
                    <span className="text-xs font-mono text-emerald-300">
                      STEP {flow.step}
                    </span>
                    <h3
                      className="text-base font-semibold mt-1 mb-2"
                      style={{ color: "#ffffff" }}
                    >
                      {flow.title}
                    </h3>
                    <p className="text-sm text-gray-200 leading-relaxed">
                      {flow.description}
                    </p>
                  </div>
                ))}
              </div>

              {cs.wireframesImage && (
                <div className="mt-8">
                  <p className="text-xs uppercase tracking-wider text-gray-300 mb-3">
                    Low-Fidelity Wireframes & Flow
                  </p>
                  <img
                    src={cs.wireframesImage}
                    alt={`${project.name} wireframes`}
                    className="w-full rounded-xl border border-white/15"
                  />
                </div>
              )}
            </section>

            {/* 5. High-Fidelity Screens (Optional Gallery) */}
            {cs.finalScreensImages && cs.finalScreensImages.length > 0 && (
              <section>
                <h2
                  className="text-2xl font-bold mb-6"
                  style={{ color: "#ffffff" }}
                >
                  High-Fidelity Interface
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {cs.finalScreensImages.map((item, idx) => (
                    <figure key={idx} className="space-y-2">
                      <img
                        src={item.src}
                        alt={item.caption}
                        className="w-full rounded-xl border border-white/15"
                      />
                      <figcaption className="text-xs text-gray-300">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* 6. Usability Testing & Iteration */}
            <section>
              <h2
                className="text-2xl font-bold mb-2"
                style={{ color: "#ffffff" }}
              >
                Usability Testing & Iteration
              </h2>
              <p className="text-sm text-gray-300 mb-6">
                {cs.usabilityTesting.summary}
              </p>
              <div className="space-y-4">
                {cs.usabilityTesting.iterations.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white/[0.04] border border-white/15 grid md:grid-cols-2 gap-6"
                  >
                    <div>
                      <span className="text-xs uppercase tracking-wider text-amber-300">
                        Before · Friction Found
                      </span>
                      <p className="text-sm text-gray-100 mt-1">{item.issue}</p>
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-wider text-emerald-300">
                        After · Design Fix
                      </span>
                      <p className="text-sm text-gray-100 mt-1">{item.fix}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        ) : (
          /* STANDARD FRONTEND PROJECT TEMPLATE */
          <section className="max-w-5xl mx-auto">
            <h2
              className="text-2xl font-bold mb-4"
              style={{ color: "#ffffff" }}
            >
              Project Highlights & Design Decisions
            </h2>
            <ul className="space-y-3 text-gray-200 list-disc list-inside">
              {(project.highlights || [project.description]).map(
                (point, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {point}
                  </li>
                )
              )}
            </ul>
          </section>
        )}
      </main>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: PROJECTS.map((project) => ({
      params: { slug: project.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const project = PROJECTS.find((p) => p.slug === params?.slug);
  if (!project) {
    return { notFound: true };
  }
  return {
    props: { project },
  };
};