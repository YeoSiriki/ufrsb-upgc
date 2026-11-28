import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Rendu Markdown sécurisé : le HTML brut est ignoré (protection XSS).
export function Markdown({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div className={`prose prose-slate max-w-none prose-headings:text-bleu-fonce prose-strong:text-encre ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml
        components={{ a: ({ href, children }) => <a href={href} {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a> }}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
