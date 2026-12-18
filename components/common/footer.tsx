import { EMAIL, MENULINKS, SOCIAL_LINKS } from "../../constants";
import Image from "next/image";
import Button, { ButtonTypes } from "./button";

const Footer = () => {
  const renderSocialIcons = (): React.ReactNode => {
    const allowed = ["github", "instagram", "linkedin"];
    return Object.keys(SOCIAL_LINKS)
      .filter((key) => allowed.includes(key))
      .map((el: keyof typeof SOCIAL_LINKS) => (
        <a
          href={SOCIAL_LINKS[el]}
          key={el}
          className="link social-icon-light hover:opacity-100 duration-300 md:px-2 px-1"
          rel="noreferrer"
          target="_blank"
        >
          <Image src={`/social/${el}.svg`} alt={el} width={40} height={40} />
        </a>
      ));
  };

  const renderFooterContent = (): React.ReactNode => (
    <>
      <p className="section-title-sm mb-4" style={{ color: "#c4ae8a" }}>
        Contact
      </p>
      <h1 className="font-display font-medium text-4xl md:text-6xl text-center tracking-tight" style={{ color: "#fbfaf7" }}>
        Let&apos;s connect
      </h1>
      <div className="flex mt-8">{renderSocialIcons()}</div>
      <div className="flex mt-8">
        <Button
          classes="mr-3"
          type={ButtonTypes.OUTLINE}
          name="Resume"
          otherProps={{
            target: "_blank",
            rel: "noreferrer",
          }}
          href="/UXUIAlexandraTeranResume.pdf"
        ></Button>
        <Button
          classes="ml-3"
          type={ButtonTypes.WHITE}
          name="Let's Talk"
          href={`mailto:${EMAIL}`}
          otherProps={{
            target: "_blank",
            rel: "noreferrer",
          }}
        ></Button>
      </div>
    </>
  );

  const { ref: footerRef } = MENULINKS[4];

  return (
    <footer
      className="w-full relative select-none bg-cover flex flex-col items-stretch"
      id={footerRef}
    >
      <Image
        src="/footer-curve.svg"
        alt="Footer"
        className="w-full"
        loading="lazy"
        height={290}
        role="presentation"
        width={1440}
      />
      <div className="h-full w-full">
        <div className="section-container flex-col flex h-full justify-end z-10 items-center py-12">
          {renderFooterContent()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
