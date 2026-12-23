"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const messages = siteConfig.announcements;

  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % messages.length),
      4000,
    );
    return () => window.clearInterval(timer);
  }, [messages.length]);

  return (
    <div className="flex h-9 items-center justify-center overflow-hidden bg-primary px-4">
      <p key={index} className="topbar-msg truncate text-[0.7rem] font-extrabold uppercase tracking-[0.14em] sm:text-xs">
        {messages[index]}
      </p>
    </div>
  );
}
