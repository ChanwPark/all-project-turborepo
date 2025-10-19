'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

import { Button } from '@repo/ui/components/button';
import { Card, CardContent } from '@repo/ui/components/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@repo/ui/components/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@repo/ui/components/tabs';

export interface PropInfo {
  name: string;
  type: string;
  description: string;
  default?: string;
}

export interface ExampleInfo {
  title: string;
  code: string;
  description?: string;
}

interface ComponentDocProps {
  title: string;
  description: string;
  installation?: string;
  usage: string;
  props?: PropInfo[];
  examples?: ExampleInfo[];
  children?: React.ReactNode;
}

function CodeBlock({ code, testId }: { code: string; testId?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-2 top-2 h-8 w-8"
        onClick={handleCopy}
        data-testid="copy-code-button"
      >
        {copied ? (
          <Check className="h-4 w-4" data-testid="copied-icon" />
        ) : (
          <Copy className="h-4 w-4" />
        )}
      </Button>
      <pre className="bg-muted rounded-lg p-4 overflow-x-auto">
        <code className="text-sm">{code}</code>
      </pre>
    </div>
  );
}

export function ComponentDoc({
  title,
  description,
  installation,
  usage,
  props,
  examples,
  children,
}: ComponentDocProps) {
  return (
    <div className="prose dark:prose-invert max-w-none">
      <h1>{title}</h1>
      <p className="lead" data-testid="doc-description">
        {description}
      </p>

      {installation && (
        <div data-testid="installation-section">
          <h2 id="installation">설치</h2>
          <Tabs defaultValue="pnpm">
            <TabsList>
              <TabsTrigger value="pnpm" data-testid="install-tab-pnpm">
                pnpm
              </TabsTrigger>
              <TabsTrigger value="npm" data-testid="install-tab-npm">
                npm
              </TabsTrigger>
              <TabsTrigger value="yarn" data-testid="install-tab-yarn">
                yarn
              </TabsTrigger>
            </TabsList>
            <TabsContent value="pnpm">
              <CodeBlock code={`pnpm add ${installation}`} />
            </TabsContent>
            <TabsContent value="npm">
              <CodeBlock code={`npm install ${installation}`} />
            </TabsContent>
            <TabsContent value="yarn">
              <CodeBlock code={`yarn add ${installation}`} />
            </TabsContent>
          </Tabs>
        </div>
      )}

      <div data-testid="usage-section">
        <h2 id="usage">사용법</h2>
        <CodeBlock code={usage} />
      </div>

      {props && props.length > 0 && (
        <div data-testid="props-section">
          <h2 id="props">Props</h2>
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Default</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {props.map((prop) => (
                    <TableRow key={prop.name}>
                      <TableCell className="font-mono font-semibold">
                        {prop.name}
                      </TableCell>
                      <TableCell className="font-mono text-sm text-muted-foreground">
                        {prop.type}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {prop.default || '-'}
                      </TableCell>
                      <TableCell>{prop.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}

      {examples && examples.length > 0 && (
        <div data-testid="examples-section">
          <h2 id="examples">예제</h2>
          <Tabs defaultValue={examples[0]?.title || ''}>
            <TabsList>
              {examples.map((example) => (
                <TabsTrigger key={example.title} value={example.title}>
                  {example.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {examples.map((example) => (
              <TabsContent key={example.title} value={example.title}>
                {example.description && <p>{example.description}</p>}
                <CodeBlock code={example.code} />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}

      {children}
    </div>
  );
}
