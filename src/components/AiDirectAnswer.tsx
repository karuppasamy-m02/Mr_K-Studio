import React from 'react';

interface AiDirectAnswerProps {
  question: string;
  answer: string;
  category?: string;
}

export default function AiDirectAnswer({
  question,
  answer,
  category = 'VIZCORE KNOWLEDGE BRIEF',
}: AiDirectAnswerProps) {
  return (
    <aside
      aria-label={question}
      className="my-10 p-6 sm:p-8 rounded-2xl bg-[#0E0E0E] border border-white/[0.08] border-l-2 border-l-[#FFC107]"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FFC107] mb-2">
        {category}
      </p>
      <h3 className="font-display font-bold text-base sm:text-lg text-white mb-2">
        {question}
      </h3>
      <p className="text-sm text-[#A1A1AA] leading-relaxed max-w-4xl">{answer}</p>
    </aside>
  );
}
