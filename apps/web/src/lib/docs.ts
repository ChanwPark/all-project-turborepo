export interface DocumentItem {
  id: string;
  title: string;
  href: string;
  description?: string;
}

export interface DocumentCategory {
  id: string;
  title: string;
  items: DocumentItem[];
}

export const DOCS_CATEGORIES: DocumentCategory[] = [
  {
    id: 'overview',
    title: '개요',
    items: [
      {
        id: 'introduction',
        title: '소개',
        href: '/docs',
        description: 'Turborepo 문서 소개',
      },
      {
        id: 'getting-started',
        title: '시작하기',
        href: '/docs/getting-started',
        description: '프로젝트 시작하기',
      },
    ],
  },
  {
    id: 'ui-components',
    title: 'UI 컴포넌트',
    items: [
      {
        id: 'button',
        title: 'Button',
        href: '/docs/ui/button',
        description: '버튼 컴포넌트',
      },
      {
        id: 'card',
        title: 'Card',
        href: '/docs/ui/card',
        description: '카드 컴포넌트',
      },
      {
        id: 'badge',
        title: 'Badge',
        href: '/docs/ui/badge',
        description: '배지 컴포넌트',
      },
      {
        id: 'avatar',
        title: 'Avatar',
        href: '/docs/ui/avatar',
        description: '아바타 컴포넌트',
      },
    ],
  },
  {
    id: 'hooks',
    title: 'Hooks',
    items: [
      {
        id: 'use-debounce',
        title: 'useDebounce',
        href: '/docs/hooks/use-debounce',
        description: '디바운스 훅',
      },
      {
        id: 'use-throttle',
        title: 'useThrottle',
        href: '/docs/hooks/use-throttle',
        description: '스로틀 훅',
      },
      {
        id: 'use-media-query',
        title: 'useMediaQuery',
        href: '/docs/hooks/use-media-query',
        description: '미디어 쿼리 훅',
      },
      {
        id: 'use-funnel',
        title: 'useFunnel',
        href: '/docs/hooks/use-funnel',
        description: '퍼널 훅',
      },
    ],
  },
  {
    id: 'api-client',
    title: 'API Client',
    items: [
      {
        id: 'setup',
        title: '설정',
        href: '/docs/api-client/setup',
        description: 'API 클라이언트 설정',
      },
      {
        id: 'usage',
        title: '사용법',
        href: '/docs/api-client/usage',
        description: 'API 클라이언트 사용법',
      },
    ],
  },
  {
    id: 'modal-system',
    title: 'Modal System',
    items: [
      {
        id: 'basic-usage',
        title: '기본 사용법',
        href: '/docs/modal/basic-usage',
        description: '모달 기본 사용법',
      },
      {
        id: 'advanced-patterns',
        title: '고급 패턴',
        href: '/docs/modal/advanced-patterns',
        description: '모달 고급 패턴',
      },
    ],
  },
];

export function getDocBySlug(slug: string): DocumentItem | undefined {
  for (const category of DOCS_CATEGORIES) {
    const document = category.items.find((item) => item.id === slug);
    if (document) return document;
  }
  return undefined;
}

export function getDocCategory(categoryId: string): DocumentCategory | undefined {
  return DOCS_CATEGORIES.find((category) => category.id === categoryId);
}

export function getAllDocPaths(): string[] {
  const paths: string[] = [];
  for (const category of DOCS_CATEGORIES) {
    for (const item of category.items) {
      paths.push(item.href);
    }
  }
  return paths;
}
