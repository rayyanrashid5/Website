"use client";

import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { services, dailyDrivers } from "@/data/services";
import { SectionReveal } from "@/components/section-reveal";
import { useSmoothScroll } from "@/components/smooth-scroll-provider";

export function ServicesSection() {
  const lenis = useSmoothScroll();

  const jumpToProject = (projectId: string) => {
    const target = document.getElementById(`project-${projectId}`);
    if (!target) return;
    if (lenis && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenis.scrollTo(target, { offset: -90, duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: "auto", block: "center" });
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.style.outline = "2px solid var(--mauve)";
      window.setTimeout(() => { target.style.outline = ""; }, 1500);
    } else {
      gsap.fromTo(target, { boxShadow: "0 0 0 0 rgba(172,137,154,0)" }, { boxShadow: "0 0 0 3px rgba(172,137,154,.8)", duration: 0.25, repeat: 2, yoyo: true, onComplete: () => gsap.set(target, { clearProps: "boxShadow" }) });
    }
  };

  return (
    <section id="services" className="services-section section-pad" aria-labelledby="services-title">
      <div className="services-layout">
        <div className="services-intro">
          <SectionReveal>
            <p className="section-number">02 / SERVICES</p>
            <h2 id="services-title" className="section-title">What I <em>do.</em></h2>
            <p className="section-intro">A considered mix of design, technology and motion to make your next website feel unmistakably yours.</p>
          </SectionReveal>
        </div>
        <div className="services-list">
          {services.map((service) => (
            <SectionReveal key={service.number} y={24}>
              <article className="service-row">
                <span className="service-number">{service.number}</span>
                <div className="service-main">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-tags">{service.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                </div>
                <button type="button" className="service-sample-link" onClick={() => jumpToProject(service.projectId)}>
                  See a sample <ArrowUpRight size={16} />
                </button>
              </article>
            </SectionReveal>
          ))}
        </div>
      </div>

      <div className="stack-block">
        <SectionReveal>
          <div className="stack-heading"><p className="section-number">STACK / DAILY DRIVERS</p><h3>Tools of the <em>trade.</em></h3></div>
          <div className="stack-chips">{dailyDrivers.map((tool, index) => <span key={tool} style={{ transitionDelay: `${index * 45}ms` }}>{tool}</span>)}</div>
        </SectionReveal>
      </div>
    </section>
  );
}
