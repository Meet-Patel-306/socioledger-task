/* eslint-disable @next/next/no-img-element */
import React from "react";
import { Section } from "../../components/Section.jsx";
import { SectionHeader } from "../../components/SectionHeader.jsx";

const HeroComponent = ({
  layout = "split",
  background,
  backdrop,
  eyebrow,
  title,
  description,
  buttons,
  image,
  padding,
}) => {
  const isCinematic = layout === "cinematic";
  const isCentered = layout === "centered";
  const isBrowser = layout === "browser";

  const src = image?.source?.src;
  const alt = image?.source?.alt ?? "";

  const media =
    image?.mode === "custom" && image.content ? (
      <image.content className="block min-h-[356px] w-full rounded-[var(--site-radius-l)]" />
    ) : src ? (
      <img
        className={`block w-full object-cover ${
          layout === "split" ? "aspect-[4/3]" : "aspect-video"
        } ${
          isCentered || isBrowser
            ? "shadow-none"
            : "rounded-[var(--site-radius-l)] shadow-[var(--site-shadow-l)]"
        } ${
          isCentered
            ? "[mask-image:linear-gradient(to_bottom,black_55%,transparent)]"
            : ""
        } ${isBrowser ? "rounded-none" : ""}`}
        src={src}
        alt={alt}
      />
    ) : null;

  return (
    <Section
      className={`relative flex items-center ${
        isCinematic
          ? "isolate min-h-[clamp(480px,32vw,760px)] items-end overflow-hidden text-white [--site-color-accent:#ffffff] [--site-color-accent-hover:#e5e5e5] [--site-color-on-accent:#171717] after:absolute after:inset-0 after:-z-[1] after:bg-[linear-gradient(to_top,rgb(0_0_0_/_80%),rgb(0_0_0_/_25%)_60%,transparent)] after:content-['']"
          : ""
      }`}
      background={isCinematic ? "default" : background}
      backdrop={isCinematic ? "none" : backdrop}
      spaced
      padding={padding}
    >
      {isCinematic && src && (
        <img
          className="pointer-events-none absolute inset-0 -z-[2] h-full w-full object-cover motion-safe:animate-[hero-zoom_20s_ease-out_both]"
          src={src}
          alt={alt}
        />
      )}

      <div
        className={`flex w-full flex-col gap-12 ${
          layout === "split"
            ? "lg:grid lg:grid-cols-2 lg:items-center lg:gap-16"
            : ""
        } ${isCentered || isBrowser ? "items-center" : ""}`}
      >
        <SectionHeader
          align={isCentered || isBrowser ? "center" : "start"}
          size="display"
          titleAs="h1"
          eyebrow={eyebrow}
          title={title}
          description={description}
          buttons={buttons}
        />

        {!isCinematic && media && (
          <div
            className={`relative w-full ${
              isCentered || isBrowser ? "max-w-[1080px]" : ""
            } ${
              isBrowser
                ? "overflow-hidden rounded-[var(--site-radius-l)] border border-[var(--site-color-border)] bg-[var(--site-color-surface)] shadow-[var(--site-shadow-l)]"
                : ""
            }`}
          >
            {isBrowser && (
              <div
                className="flex gap-1.5 border-b border-[var(--site-color-border)] px-4 py-3"
                aria-hidden="true"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-color-border)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-color-border)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--site-color-border)]" />
              </div>
            )}

            {media}
          </div>
        )}
      </div>
    </Section>
  );
};

export default HeroComponent;
