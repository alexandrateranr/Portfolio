import { EMAIL, MENULINKS, SOCIAL_LINKS, TYPED_STRINGS } from "../../constants";
import React, { MutableRefObject, useEffect, useRef } from "react";
import Typed from "typed.js";
import Image from "next/image";
import { gsap, Linear } from "gsap";
import Button, { ButtonTypes } from "../common/button";

const HERO_STYLES = {
  SECTION:
    "w-full flex items-center justify-center py-8 section-container min-h-screen relative mb-16",
  CONTENT: "flex flex-col items-center text-center select-none max-w-4xl",
  SOCIAL_LINK: "link hover:opacity-100 duration-300 md:mr-5 mr-3 social-icon",
  BG_WRAPPER:
    "absolute hero-bg right-0 md:bottom-0 bottom-8 -z-1 md:w-3/4 w-full scale-125 sm:scale-100 flex items-end",
  TYPED_SPAN: "text-xl sm:text-2xl md:text-3xl font-light seq",
};

const HeroSection = React.memo(() => {
  const typedSpanElement: MutableRefObject<HTMLSpanElement | null> = useRef(null);
  const targetSection: MutableRefObject<HTMLDivElement | null> = useRef(null);

  const initTypeAnimation = (el: HTMLSpanElement): Typed => {
    return new Typed(el, {
      strings: TYPED_STRINGS,
      typeSpeed: 50,
      backSpeed: 40,
      backDelay: 3500,
      loop: true,
    });
  };

  const initRevealAnimation = (sectionEl: HTMLDivElement): GSAPTimeline => {
    const revealTl = gsap.timeline({ defaults: { ease: Linear.easeNone } });
    revealTl
      .to(sectionEl, { opacity: 1, duration: 1.2 })
      .from(
        sectionEl.querySelectorAll(".seq"),
        { opacity: 0, y: 12, duration: 0.45, stagger: 0.25 },
        "<0.1"
      );

    return revealTl;
  };

  useEffect(() => {
    let typed: Typed | null = null;
    let revealTl: GSAPTimeline | null = null;

    if (typedSpanElement.current) {
      typed = initTypeAnimation(typedSpanElement.current);
    }

    if (targetSection.current) {
      revealTl = initRevealAnimation(targetSection.current);
    }

    return () => {
      try {
        typed?.destroy();
      } catch {
        // Ignore cleanup error if DOM node was already removed during route transition
      }
      typed = null;
      revealTl?.kill();
    };
  }, []);

  const renderSocialLinks = (): React.ReactNode => {
    const allowed = ["linkedin", "github", "instagram"];
    return allowed.map((el: keyof typeof SOCIAL_LINKS) => (
      <a
        href={SOCIAL_LINKS[el]}
        key={el}
        className={HERO_STYLES.SOCIAL_LINK}
        rel="noreferrer noopener"
        target="_blank"
        aria-label={el}
      >
        <Image src={`/social/${el}.svg`} alt={el} width={40} height={40} />
      </a>
    ));
  };

  const renderHeroContent = (): React.ReactNode => (
    <div className={HERO_STYLES.CONTENT}>
      <p className="section-title-sm seq mb-8">UX / UI Design & Frontend Engineering</p>
      <h1 className="font-display text-6xl sm:text-7xl md:text-8xl font-medium seq tracking-tight leading-none">
        Alexandra Teran
      </h1>
      <div
        className="w-12 h-px seq my-8"
        style={{ backgroundColor: "var(--accent)" }}
      />
      <p className="mb-10 min-h-[2.25rem] sm:min-h-[2.5rem]">
        <span className={HERO_STYLES.TYPED_SPAN} ref={typedSpanElement}></span>
      </p>
      <div className="flex seq mb-10">{renderSocialLinks()}</div>
      <div className="flex flex-wrap justify-center gap-4 seq">
        <Button
          type={ButtonTypes.OUTLINE}
          name="Resume"
          otherProps={{
            target: "_blank",
            rel: "noreferrer noopener",
          }}
          href="/UXUIAlexandraTeranResume.pdf"
        />
        <Button
          type={ButtonTypes.PRIMARY}
          name="Let's Talk"
          href={`mailto:${EMAIL}`}
          otherProps={{
            target: "_blank",
            rel: "noreferrer noopener",
          }}
        />
      </div>
    </div>
  );

  const { ref: heroSectionRef } = MENULINKS[0];

  return (
    <section
      className={HERO_STYLES.SECTION}
      id={heroSectionRef}
      ref={targetSection}
      style={{ opacity: 0 }}
    >
      {renderHeroContent()}
    </section>
  );
});

HeroSection.displayName = "LandingHero";

export default HeroSection;