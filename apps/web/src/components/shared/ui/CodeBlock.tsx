'use client';

import { Button } from '@repo/ui/components/button';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';


interface CodeBlockProperties {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  testId?: string;
}

export function CodeBlock({
  code,
  language = 'typescript',
  showLineNumbers = true,
  testId,
}: CodeBlockProperties) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative my-6" data-testid={testId}>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-3 top-3 h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100 z-10"
        onClick={handleCopy}
        data-testid="copy-code-button">
        {copied ? (
          <Check className="h-4 w-4" data-testid="copied-icon" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
      <div className="overflow-hidden rounded-lg border bg-zinc-950">
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          showLineNumbers={showLineNumbers}
          customStyle={{
            margin: 0,
            padding: '1.5rem',
            background: 'transparent',
            fontSize: '0.875rem',
            lineHeight: '1.7',
          }}
          codeTagProps={{
            style: {
              fontFamily:
                'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
            },
          }}>
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
