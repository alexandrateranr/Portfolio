import styles from "./ProjectTile.module.scss";
import Image from "next/image";
import Link from "next/link";
import React, { MutableRefObject, useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";
import { IProject } from "../../constants";

const ProjectTile = ({
  project,
  animationEnabled,
}: {
  project: IProject;
  animationEnabled: boolean;
}) => {
  const projectCard: MutableRefObject<HTMLDivElement | null> = useRef(null);
  const {
    slug,
    type,
    name,
    tech,
    image,
    description,
    gradient: [stop1, stop2],
  } = project;

  useEffect(() => {
    if (!animationEnabled || !projectCard.current) return;

    VanillaTilt.init(projectCard.current, {
      max: 3,
      speed: 450,
      glare: false,
      gyroscope: false,
    });

    return () => {
      const tiltInstance = (
        projectCard.current as HTMLDivElement & {
          vanillaTilt?: { destroy: () => void };
        }
      )?.vanillaTilt;
      try {
        tiltInstance?.destroy();
      } catch {
        // Ignore cleanup errors during route transitions
      }
    };
  }, [animationEnabled]);

  return (
    <Link
      href={`/projects/${slug}`}
      className="link group w-[330px] sm:w-[390px] md:w-[420px] shrink-0 overflow-hidden rounded-2xl snap-start project-tile-enhanced block focus:outline-none focus:ring-2 focus:ring-white/40"
      style={{
        WebkitMaskImage: "-webkit-radial-gradient(white, black)",
      }}
    >
      <div
        ref={projectCard}
        className={`${styles.ProjectTile} h-full rounded-2xl relative overflow-hidden flex flex-col justify-between p-6 sm:p-7 border border-white/15 group-hover:border-white/30 transition-all duration-300 group-hover:-translate-y-1 shadow-lg`}
        style={{
          background: `linear-gradient(145deg, ${stop1} 0%, ${stop2} 100%)`,
        }}
      >
        <div>
          {/* Clean Project Preview Artwork */}
          <div className="relative w-full h-44 sm:h-48 rounded-xl overflow-hidden bg-black/25 border border-white/10 mb-5">
            <Image
              src={image}
              alt={name}
              layout="fill"
              objectFit="cover"
              className="transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>

          {/* Title + Action Cue */}
          <div className="z-10 flex items-start justify-between gap-3 mb-2">
            <h3 className="text-xl sm:text-2xl font-display font-semibold text-white leading-snug">
              {name}
            </h3>
            <span className="shrink-0 text-xs font-medium tracking-wide text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-all pt-1">
              {type === "case-study" ? "Case Study →" : "Explore →"}
            </span>
          </div>

          {/* Concise Description */}
          <p className="z-10 text-sm sm:text-[15px] text-white font-sans font-normal leading-relaxed line-clamp-2 mb-5 drop-shadow-sm">
          {description}
          </p>
        </div>

        {/* Restrained Stack Tags */}
        <div className="z-10 flex flex-wrap gap-1.5">
          {tech.slice(0, 3).map((item) => (
            <span
              key={item}
              className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-black/25 text-white/80 border border-white/10"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default ProjectTile;