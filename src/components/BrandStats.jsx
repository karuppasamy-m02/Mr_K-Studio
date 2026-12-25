'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 16;
    const increment = target / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

const metrics = [
  { label: 'Client Partnerships', value: 20, suffix: '+', note: 'Across Tamil Nadu & India' },
  { label: 'Core Disciplines', value: 7, suffix: '', note: 'Strategy to Motion Systems' },
  { label: 'SEO & GEO Ready', value: 100, suffix: '%', note: 'Google + AI Citation Graph' },
  { label: 'Avg. Response SLA', value: 24, suffix: 'h', note: 'Direct Consultant Access' },
];

export default function BrandStats() {
  return (
    <section className="relative bg-[#0A0A0A] border-y border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/[0.08]">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="py-8 sm:py-10 px-4 sm:px-8 flex flex-col justify-between group hover:bg-white/[0.015] transition-colors"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A7A82] mb-3 block">
                0{idx + 1} / {metric.label}
              </span>
              <div className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight group-hover:text-[#FFC107] transition-colors">
                <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              </div>
              <p className="text-[11px] sm:text-xs text-[#8A8A92] mt-2">{metric.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
