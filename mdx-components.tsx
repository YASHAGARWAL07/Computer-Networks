import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => <h2 className="mdx-heading" {...props} />,
    blockquote: (props) => <blockquote className="callout definition-card" {...props} />,
    table: (props) => <div className="mdx-table-wrap"><table {...props} /></div>,
    code: (props) => <code className="inline-code" {...props} />,
    ...components,
  };
}
