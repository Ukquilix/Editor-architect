import React from 'react';
// Assuming react-markdown is available in the environment
// @ts-ignore
import ReactMarkdown from 'react-markdown';
// @ts-ignore
import remarkGfm from 'remark-gfm';


interface ReportDisplayProps {
  report: string;
}

const ReportDisplay: React.FC<ReportDisplayProps> = ({ report }) => {
  return (
    <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-slate-100 prose-strong:text-slate-100 prose-ul:list-disc prose-li:text-slate-300 max-w-none">
      <ReactMarkdown
        children={report}
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => <h1 className="text-2xl font-lora font-bold mb-4 text-cyan-400" {...props} />,
          h2: ({ node, ...props }) => <h2 className="text-xl font-lora font-bold mt-6 mb-3 text-cyan-400" {...props} />,
          h3: ({ node, ...props }) => <h3 className="text-lg font-lora font-semibold mt-4 mb-2 text-slate-200" {...props} />,
          p: ({ node, ...props }) => <p className="mb-4 leading-relaxed" {...props} />,
          ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
          li: ({ node, ...props }) => <li className="pl-2" {...props} />,
          strong: ({ node, ...props }) => <strong className="font-semibold text-slate-100" {...props} />,
          hr: ({ node, ...props }) => <hr className="border-slate-700 my-6" {...props} />,
        }}
      />
    </div>
  );
};

export default ReportDisplay;
