'use client';

import { useDebounce } from '@repo/hooks';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@repo/ui/components/card';
import { Input } from '@repo/ui/components/input';
import { useState } from 'react';

import { ComponentDoc } from '@/components/features/docs/ComponentDoc';
import { TableOfContents } from '@/components/features/docs/TableOfContents';

const headings = [
  { id: 'installation', text: '설치', level: 2 as const },
  { id: 'usage', text: '사용법', level: 2 as const },
  { id: 'parameters', text: 'Parameters', level: 2 as const },
  { id: 'examples', text: '예제', level: 2 as const },
  { id: 'demo', text: '라이브 데모', level: 2 as const },
];

const parameters = [
  {
    name: 'value',
    type: 'any',
    description: '디바운스할 값',
  },
  {
    name: 'delay',
    type: 'number',
    description: '지연 시간 (밀리초)',
    default: '500',
  },
];

const examples = [
  {
    title: '검색 인풋',
    description: '검색 입력에서 API 호출을 최적화합니다.',
    code: `import { useState } from 'react';
import useDebounce from '@repo/hooks/use-debounce';

export function SearchInput() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  // debouncedSearch가 변경될 때만 API 호출
  useEffect(() => {
    if (debouncedSearch) {
      fetchSearchResults(debouncedSearch);
    }
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      placeholder="검색..."
    />
  );
}`,
  },
  {
    title: 'API 호출 최적화',
    description:
      '사용자 입력마다 API를 호출하지 않고 디바운스된 값으로 호출합니다.',
    code: `import { useState, useEffect } from 'react';
import useDebounce from '@repo/hooks/use-debounce';

export function UserSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    const searchUsers = async () => {
      if (debouncedQuery) {
        const data = await fetch(\`/api/users?q=\${debouncedQuery}\`);
        setResults(await data.json());
      }
    };
    searchUsers();
  }, [debouncedQuery]);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {results.map(user => <li key={user.id}>{user.name}</li>)}
      </ul>
    </div>
  );
}`,
  },
  {
    title: '실시간 검증',
    description: '폼 입력 값의 실시간 검증을 디바운스합니다.',
    code: `import { useState, useEffect } from 'react';
import useDebounce from '@repo/hooks/use-debounce';

export function EmailValidation() {
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(null);
  const debouncedEmail = useDebounce(email, 500);

  useEffect(() => {
    if (debouncedEmail) {
      const valid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(debouncedEmail);
      setIsValid(valid);
    }
  }, [debouncedEmail]);

  return (
    <div>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="이메일 입력"
      />
      {isValid !== null && (
        <p>{isValid ? '유효한 이메일' : '잘못된 이메일'}</p>
      )}
    </div>
  );
}`,
  },
];

function DebounceDemo() {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, 500);

  return (
    <Card data-testid="demo-section">
      <CardHeader>
        <CardTitle>라이브 데모</CardTitle>
        <CardDescription>
          입력을 멈춘 후 500ms 뒤에 디바운스된 값이 업데이트됩니다
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">입력 값:</label>
          <Input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="여기에 입력하세요..."
            data-testid="debounce-demo-input"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">현재 값:</label>
          <div className="p-3 bg-muted rounded-md">
            <code>{value || '(비어있음)'}</code>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">
            디바운스된 값:
          </label>
          <div
            className="p-3 bg-muted rounded-md"
            data-testid="debounced-value">
            <code>{debouncedValue || '(비어있음)'}</code>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function UseDebounceDocumentPage() {
  return (
    <>
      <ComponentDoc
        title="useDebounce"
        description="값의 업데이트를 지연시켜 불필요한 리렌더링과 API 호출을 방지합니다."
        installation="@repo/hooks"
        usage={`import useDebounce from '@repo/hooks/use-debounce';

export function Example() {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, 500);

  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}`}
        examples={examples}>
        <div data-testid="parameters-section">
          <h2 id="parameters">Parameters</h2>
          <Card>
            <CardContent className="p-0">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-semibold">Name</th>
                    <th className="text-left p-4 font-semibold">Type</th>
                    <th className="text-left p-4 font-semibold">Default</th>
                    <th className="text-left p-4 font-semibold">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {parameters.map((parameter) => (
                    <tr key={parameter.name} className="border-b last:border-0">
                      <td className="p-4 font-mono font-semibold">
                        {parameter.name}
                      </td>
                      <td className="p-4 font-mono text-sm text-muted-foreground">
                        {parameter.type}
                      </td>
                      <td className="p-4 font-mono text-sm">
                        {parameter.default || '-'}
                      </td>
                      <td className="p-4">{parameter.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 id="demo">라이브 데모</h2>
          <DebounceDemo />
        </div>
      </ComponentDoc>

      <div className="hidden xl:block fixed right-8 top-24 w-52">
        <TableOfContents headings={headings} />
      </div>
    </>
  );
}
