'use client';

import { ComponentDoc } from '@/components/features/docs/ComponentDoc';
import { TableOfContents } from '@/components/features/docs/TableOfContents';

const headings = [
  { id: 'installation', text: '설치', level: 2 as const },
  { id: 'usage', text: '사용법', level: 2 as const },
  { id: 'props', text: 'Props', level: 2 as const },
  { id: 'examples', text: '예제', level: 2 as const },
];

const buttonProperties = [
  {
    name: 'variant',
    type: '"default" | "destructive" | "outline" | "secondary" | "ghost" | "link"',
    description: '버튼의 시각적 스타일',
    default: '"default"',
  },
  {
    name: 'size',
    type: '"default" | "sm" | "lg" | "icon"',
    description: '버튼의 크기',
    default: '"default"',
  },
  {
    name: 'disabled',
    type: 'boolean',
    description: '버튼 비활성화 여부',
    default: 'false',
  },
  {
    name: 'onClick',
    type: '() => void',
    description: '클릭 이벤트 핸들러',
  },
];

const examples = [
  {
    title: '기본 버튼들',
    description: '다양한 variant를 가진 버튼들입니다.',
    code: `import { Button } from '@repo/ui/components/button';

export function BasicButtons() {
  return (
    <div className="flex gap-2">
      <Button variant="default">Default</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}`,
  },
  {
    title: '아이콘과 함께',
    description: '아이콘을 포함한 버튼 예제입니다.',
    code: `import { Button } from '@repo/ui/components/button';
import { Mail } from 'lucide-react';

export function IconButton() {
  return (
    <Button>
      <Mail className="mr-2 h-4 w-4" />
      Login with Email
    </Button>
  );
}`,
  },
  {
    title: '로딩 상태',
    description: '로딩 중인 버튼입니다.',
    code: `import { Button } from '@repo/ui/components/button';
import { Loader2 } from 'lucide-react';

export function LoadingButton() {
  return (
    <Button disabled>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Please wait
    </Button>
  );
}`,
  },
  {
    title: '버튼 그룹',
    description: '여러 버튼을 그룹으로 표시합니다.',
    code: `import { Button } from '@repo/ui/components/button';

export function ButtonGroup() {
  return (
    <div className="flex gap-2">
      <Button size="sm">Small</Button>
      <Button size="default">Default</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}`,
  },
];

export default function ButtonDocumentPage() {
  return (
    <>
      <ComponentDoc
        title="Button"
        description="클릭 가능한 버튼 컴포넌트입니다. 다양한 variant와 size를 지원합니다."
        installation="@repo/ui"
        usage={`import { Button } from '@repo/ui/components/button';

export function Example() {
  return (
    <Button onClick={() => console.log('clicked')}>
      Click me
    </Button>
  );
}`}
        props={buttonProperties}
        examples={examples}
      />

      <div className="hidden xl:block fixed right-8 top-24 w-52">
        <TableOfContents headings={headings} />
      </div>
    </>
  );
}
