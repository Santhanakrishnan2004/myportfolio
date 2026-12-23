"use client";

import { useEffect, useState } from "react";

/** "It is 10:58 pm in Chennai, 4 h 30 min ahead of you." */
export function ChennaiTime() {
  const [text, setText] = useState("Chennai runs on India Standard Time, UTC+5:30.");
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const time = now.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" });
      const diff = 330 + now.getTimezoneOffset();
      const h = Math.floor(Math.abs(diff) / 60);
      const m = Math.abs(diff) % 60;
      const gap = [h && `${h} h`, m && `${m} min`].filter(Boolean).join(" ");
      setText(`It is ${time} in Chennai${diff ? `, ${gap} ${diff > 0 ? "ahead of" : "behind"} you` : ""}.`);
    };
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return <p className="clock">{text}</p>;
}
