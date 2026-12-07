"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

function useLocalTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () => {
      if (!SITE.timeZone) {
        setTime("--:--");
        return;
      }
      setTime(new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
        timeZone: SITE.timeZone,
      }).format(new Date()));
    };

    update();
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return time;
}

export function SiteFooter() {
  const time = useLocalTime();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand"><strong>{SITE.name}</strong><span>{SITE.role}</span><p>{SITE.tagline}</p></div>
        <div className="footer-time"><span>LOCAL TIME / {SITE.cityLabel.toUpperCase()}</span><strong>{SITE.cityLabel.toUpperCase()} {time}</strong></div>
        <Link className="back-to-top" href="#top">Back to top <ArrowUp size={15} /></Link>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span><span>DESIGNED WITH INTENTION / BUILT WITH CARE</span></div>
    </footer>
  );
}
