import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '../utils/cn.js';

/** Renders admin full_description (Markdown) with readable dark-theme typography. */
export default function ProjectMarkdown({ children, className }) {
  if (!children?.trim()) return null;

  return (
    <div
      className={cn(
        'project-prose max-w-none text-ink/75',
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children: c }) => (
            <h2 className="mb-4 mt-10 scroll-mt-24 border-b border-white/10 pb-2 text-2xl font-bold text-ink first:mt-0">{c}</h2>
          ),
          h2: ({ children: c }) => (
            <h3 className="mb-3 mt-9 scroll-mt-24 text-xl font-semibold text-ink">{c}</h3>
          ),
          h3: ({ children: c }) => (
            <h4 className="mb-2 mt-7 text-lg font-semibold text-ink/95">{c}</h4>
          ),
          p: ({ children: c }) => <p className="mb-4 leading-relaxed">{c}</p>,
          ul: ({ children: c }) => <ul className="mb-5 list-disc space-y-2 pl-5 marker:text-primary-400">{c}</ul>,
          ol: ({ children: c }) => <ol className="mb-5 list-decimal space-y-2 pl-5 marker:text-ink/50">{c}</ol>,
          li: ({ children: c }) => <li className="leading-relaxed">{c}</li>,
          strong: ({ children: c }) => <strong className="font-semibold text-ink/90">{c}</strong>,
          a: ({ href, children: c }) => (
            <a href={href} className="text-primary-300 underline decoration-primary-400/40 underline-offset-2 hover:text-primary-200" target="_blank" rel="noopener noreferrer">
              {c}
            </a>
          ),
          hr: () => <hr className="my-8 border-white/10" />,
          blockquote: ({ children: c }) => (
            <blockquote className="my-5 border-l-2 border-primary-400/50 pl-4 italic text-ink/65">{c}</blockquote>
          ),
          code: ({ className: codeClass, children: c }) =>
            codeClass ? (
              <code className={codeClass}>{c}</code>
            ) : (
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-primary-200">{c}</code>
            ),
          pre: ({ children: c }) => (
            <pre className="mb-5 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 text-sm leading-relaxed">{c}</pre>
          ),
          table: ({ children: c }) => (
            <div className="mb-6 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full min-w-[280px] text-left text-sm">{c}</table>
            </div>
          ),
          th: ({ children: c }) => <th className="border-b border-white/10 bg-white/5 px-4 py-2 font-semibold text-ink">{c}</th>,
          td: ({ children: c }) => <td className="border-b border-white/5 px-4 py-2">{c}</td>,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}