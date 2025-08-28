"use client";
import { useEffect, useState } from "react";

export default function StatsCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: any;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Ensure value is numeric for animation
    const target = typeof value === "string" ? parseFloat(value.replace(/[^0-9.-]+/g, "")) : value;
    if (isNaN(target)) return;

    let start = 0;
    const duration = 1000; // 1 second
    const startTime = performance.now();

    const step = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const current = Math.floor(progress * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [value]);

  return (
    <div
      className="flex items-center space-x-4 px-3 lg:px-4 py-6 rounded-xl bg-secondary shadow-md border border-base transition-all duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-xl hover:border-primary cursor-pointer group"
    >
      <div
        className=" p-3 rounded-full bg-primary-alt text-white transition-all duration-300 ease-in-out group-hover:bg-primary flex items-center justify-center w-12 h-12"
      >
        {icon}
      </div>

      <div>
        <div className="text-sm text-muted">{title}</div>
        <div
          className="
            text-2xl lg:text-3xl font-bold 
            transition-colors duration-300 group-hover:text-primary
          "
        >
          {typeof value === "string" ? (count >= parseFloat(value.replace(/[^0-9.-]+/g, "")) ? value : count) : count}
        </div>
      </div>
    </div>
  );
}
