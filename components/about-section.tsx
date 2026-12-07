"use client";

import { SITE } from "@/data/site";
import { SectionReveal } from "@/components/section-reveal";
import { Marquee } from "@/components/marquee";
import { PortraitMedia } from "@/components/portrait-media";

export function AboutSection() {
  return (
    <section id="about" className="about-section section-pad" aria-labelledby="about-title">
      <div className="about-heading">
        <SectionReveal>
          <p className="section-number">03 / ABOUT</p>
          <h2 id="about-title" className="section-title">About <em>me.</em></h2>
          <p className="about-location">WORKING WORLDWIDE / PRIMARY FOCUS: WEB DEVELOPMENT</p>
        </SectionReveal>
      </div>
      <div className="about-grid">
        <SectionReveal className="about-portrait-wrap">
          <div className="portrait-editorial">
            <span className="portrait-editorial-title" aria-hidden="true">RAYYAN</span>
            <PortraitMedia image={SITE.portraitImage} video={SITE.portraitVideo} />
          </div>
        </SectionReveal>
        <div className="about-copy">
          <SectionReveal>
            <p className="about-lead">Hi, I&apos;m Rayyan Rashid.</p>
            <p className="about-paragraph">
              I&apos;m an A-level graduate currently on my gap year, using this time to explore my interests, develop my skills, and turn my ideas into meaningful digital experiences.
            </p>
            <p className="about-paragraph">
              I&apos;m passionate about <mark>web development</mark>, creating modern websites that combine thoughtful design with smooth functionality. I also work in social media marketing, having created and managed social media pages for school events, helping bring their activities, stories and experiences to a wider audience.
            </p>
            <p className="about-paragraph">
              I enjoy the process of taking an idea and turning it into something people can see, use and experience. Whether it&apos;s building a website or managing a digital presence, I like combining creativity with technology.
            </p>
          </SectionReveal>
          <div className="about-details-grid">
            <SectionReveal>
              <p className="eyebrow">BACKGROUND</p>
              <ul><li>A-level graduate</li><li>Currently on a gap year</li><li>Web development</li></ul>
            </SectionReveal>
            <SectionReveal>
              <p className="eyebrow">DISCIPLINES</p>
              <ul><li>Web development</li><li>Social media marketing</li><li>Digital experience design</li></ul>
            </SectionReveal>
          </div>
        </div>
      </div>
      <Marquee words={["Curiosity", "Clarity", "Craft", "Care"]} className="about-marquee" />
    </section>
  );
}
