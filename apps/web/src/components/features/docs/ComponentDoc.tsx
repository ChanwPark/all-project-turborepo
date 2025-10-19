'use client';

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

import { CodeBlock } from '@/components/shared/ui/CodeBlock';

export interface PropertyInfo {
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

interface ComponentDocumentProperties {
  title: string;
  description: string;
  installation?: string;
  usage: string;
  props?: PropertyInfo[];
  examples?: ExampleInfo[];
  children?: React.ReactNode;
}

export function ComponentDoc({
  title,
  description,
  installation,
  usage,
  props,
  examples,
  children,
}: ComponentDocumentProperties) {
  return (
    <div className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-24 prose-h1:text-4xl prose-h1:font-bold prose-h1:tracking-tight prose-h2:text-2xl prose-h2:font-semibold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3 prose-p:text-base prose-p:leading-7 prose-p:text-muted-foreground prose-lead:text-xl prose-lead:leading-8 prose-lead:text-foreground/90">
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
              <CodeBlock
                code={`pnpm add ${installation}`}
                language="bash"
                showLineNumbers={false}
              />
            </TabsContent>
            <TabsContent value="npm">
              <CodeBlock
                code={`npm install ${installation}`}
                language="bash"
                showLineNumbers={false}
              />
            </TabsContent>
            <TabsContent value="yarn">
              <CodeBlock
                code={`yarn add ${installation}`}
                language="bash"
                showLineNumbers={false}
              />
            </TabsContent>
          </Tabs>
        </div>
      )}

      <div data-testid="usage-section">
        <h2 id="usage">사용법</h2>
        <CodeBlock code={usage} language="tsx" />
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
                  {props.map((property) => (
                    <TableRow key={property.name}>
                      <TableCell className="font-mono font-semibold">
                        {property.name}
                      </TableCell>
                      <TableCell className="font-mono text-sm text-muted-foreground">
                        {property.type}
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {property.default || '-'}
                      </TableCell>
                      <TableCell>{property.description}</TableCell>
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
                <CodeBlock code={example.code} language="tsx" />
              </TabsContent>
            ))}
          </Tabs>
        </div>
      )}

      {children}
    </div>
  );
}
