"use client";

import Link from "next/link";
import { ArrowUpRight, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SITE, SOCIAL_LINKS } from "@/data/site";
import { SectionReveal } from "@/components/section-reveal";
import { isValidEmail, isValidHttpUrl } from "@/lib/utils";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const resetTimer = useRef<number | null>(null);
  const hasEmail = isValidEmail(SITE.email);

  useEffect(() => () => {
    if (resetTimer.current) window.clearTimeout(resetTimer.current);
  }, []);

  const copyEmail = async () => {
    if (!hasEmail) {
      setAnnouncement("Add your email address in data/site.ts before using this button.");
      return;
    }
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setAnnouncement("Email address copied to clipboard.");
      if (resetTimer.current) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
      setAnnouncement("Opening your email application.");
    }
  };

  return (
    <section id="contact" className="contact-section section-pad" aria-labelledby="contact-title">
      <SectionReveal className="contact-inner">
        <p className="section-number">04 / CONTACT</p>
        <span className="availability"><i aria-hidden="true" />{SITE.availability}</span>
        <h2 id="contact-title" className="contact-title">Have a good<br /><em>one in mind?</em></h2>
        <p className="contact-intro">Tell me a little about what you are building, what you need and where you want to take it. Let&apos;s start a conversation.</p>
        <div className="contact-actions">
          <button type="button" className="button button-primary copy-email-button" onClick={copyEmail}>
            <Mail size={17} /> {copied ? "COPIED" : (hasEmail ? SITE.email : "EMAIL PENDING")} <Copy size={15} />
          </button>
          {hasEmail ? (
            <a className="text-link" href={`mailto:${SITE.email}`}>Write an email <ArrowUpRight size={16} /></a>
          ) : (
            <span className="text-link contact-email-placeholder">Email pending</span>
          )}
        </div>
        <p className="sr-only" aria-live="polite">{announcement}</p>
        <div className="contact-socials">
          {SOCIAL_LINKS.filter((link) => isValidHttpUrl(link.href)).map((link) => (
            <Link href={link.href} key={link.label} target="_blank" rel="noopener noreferrer">{link.label} <ArrowUpRight size={14} /></Link>
          ))}
          {!SOCIAL_LINKS.some((link) => isValidHttpUrl(link.href)) && <span>Social links pending</span>}
        </div>
      </SectionReveal>
      <span className="contact-decoration contact-decoration-one" aria-hidden="true">✳</span>
      <span className="contact-decoration contact-decoration-two" aria-hidden="true">✳</span>
    </section>
  );
}
