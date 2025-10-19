# 포트폴리오 사이트 개발 Task 리스트

## 📋 프로젝트 개요

- **참고 사이트**: kinhbach.dev (기본 구조), linear.app/docs (네비게이션 및 문서 스타일)
- **주요 특징**: Turborepo 컴포넌트/패키지 문서화 + 포트폴리오
- **기술 스택**: Next.js 15, React 19, TypeScript, Tailwind CSS v4, shadcn/ui, pnpm workspaces
- **언어**: 한국어
- **아이콘**: Lucide React
- **공통 컴포넌트**: packages/ui에 이미 구성됨
- **shadcn/ui**: 이미 설치됨

---

## 🏗️ Phase 1: 레이아웃 & 네비게이션 구축

### Task 1.1: Global Navigation 컴포넌트 생성

**위치:** `apps/web/src/components/shared/layout/GlobalNav.tsx`

**프롬프트:**

```
GlobalNav 컴포넌트를 만들어줘. 다음 요구사항을 포함해:

구조:
- 왼쪽: 로고 (lucide-react의 Code2 아이콘 + "개발 포트폴리오" 텍스트)
- 중앙: NavigationMenu 사용하여 메뉴 구성
  - "홈" (/)
  - "프로젝트" (/projects)
  - "문서" (/docs) - Turborepo 컴포넌트 문서
  - "소개" (/about)
  - "연락" (/contact)
- 오른쪽: 다크모드 토글 버튼 (Moon/Sun 아이콘)
- 모바일: Sheet 컴포넌트로 햄버거 메뉴

스타일:
- sticky top-0, backdrop-blur-md
- 스크롤 시 border-b 효과
- 현재 활성 페이지 하이라이트
- 부드러운 hover/active 트랜지션

패키지:
- @repo/ui/components/navigation-menu
- @repo/ui/components/button
- @repo/ui/components/sheet
- @repo/ui/components/separator
- next/link 사용
- lucide-react 아이콘
```

---

### Task 1.2: 문서 레이아웃 (Docs Layout) 구성

**위치:** `apps/web/src/app/docs/layout.tsx`

**프롬프트:**

```
Linear 스타일의 문서 레이아웃을 만들어줘:

구조:
- 왼쪽 사이드바 (240px 고정):
  - ScrollArea 사용
  - 카테고리별 Accordion으로 구성
  - 문서 목록:
    * 개요
      - 소개
      - 시작하기
    * UI 컴포넌트
      - Button
      - Card
      - Badge
      - Avatar
    * Hooks
      - useDebounce
      - useThrottle
      - useMediaQuery
      - useFunnel
    * API Client
      - 설정
      - 사용법
    * Modal System
      - 기본 사용법
      - 고급 패턴

- 메인 컨텐츠 영역:
  - max-w-4xl
  - prose 스타일링

- 오른쪽 사이드바 (200px):
  - "이 페이지에서" 제목
  - 현재 페이지 헤딩 목록 (Table of Contents)
  - 스크롤에 따라 활성 섹션 하이라이트
  - ScrollArea 사용

스타일:
- 3단 레이아웃 (사이드바 - 컨텐츠 - TOC)
- 모바일에서는 왼쪽 사이드바만 Sheet로 토글
- 부드러운 스크롤 애니메이션

패키지:
- @repo/ui/components/scroll-area
- @repo/ui/components/accordion
- @repo/ui/components/separator
- next/link
- lucide-react (ChevronRight, Menu 등)
```

---

### Task 1.3: Table of Contents 컴포넌트

**위치:** `apps/web/src/components/features/docs/TableOfContents.tsx`

**프롬프트:**

```
문서 우측에 표시될 목차 컴포넌트를 만들어줘:

기능:
- 페이지 내 h2, h3 헤딩 자동 추출
- 현재 뷰포트에 보이는 섹션 하이라이트
- 클릭 시 해당 섹션으로 부드럽게 스크롤
- useInView 훅 활용

Props:
- headings: { id: string; text: string; level: 2 | 3 }[]

스타일:
- sticky top-20
- 왼쪽 border 표시
- 활성 항목: 텍스트 볼드 + primary 색상
- h2는 일반 크기, h3는 들여쓰기 + 작은 크기

패키지:
- @repo/hooks/useInView
- @repo/ui/lib/utils (cn)
- lucide-react
```

---

## 🏠 Phase 2: 메인 홈페이지 섹션 구축

### Task 2.1: Hero Section

**위치:** `apps/web/src/components/features/home/HeroSection.tsx`

**프롬프트:**

```
메인 히어로 섹션을 만들어줘:

구조:
- 중앙 정렬
- 인사말: "안녕하세요, 저는 [이름]입니다"
- 타이틀: "프론트엔드 개발자"
- 서브타이틀: "확장 가능한 UI와 깔끔한 코드로 현대적인 웹 경험을 만듭니다 💻✨"
- CTA 버튼 2개:
  - "프로젝트 보기" (primary)
  - "문서 둘러보기" (outline)
- 프로필 이미지 3장 그리드 (Card 사용)

애니메이션:
- framer-motion 사용
- 텍스트 순차 fade-in
- 이미지 stagger 효과

스타일:
- min-h-screen
- gradient 배경
- 반응형 그리드

패키지:
- @repo/ui/components/button
- @repo/ui/components/card
- framer-motion
- next/image
- lucide-react (ArrowRight)
```

---

### Task 2.2: About Section

**위치:** `apps/web/src/components/features/home/AboutSection.tsx`

**프롬프트:**

```
소개 섹션을 만들어줘:

구조:
- "기술에 열정을 가진 개발자입니다" 메인 텍스트
- 2-3문단 자기소개
- Avatar 컴포넌트로 프로필 이미지

스타일:
- 2단 레이아웃 (텍스트 | 이미지)
- max-w-6xl 컨테이너
- 부드러운 fade-in 애니메이션

패키지:
- @repo/ui/components/avatar
- @repo/ui/components/card
- framer-motion
```

---

### Task 2.3: Expertise Section

**위치:** `apps/web/src/components/features/home/ExpertiseSection.tsx`

**프롬프트:**

```
전문 분야 섹션을 만들어줘:

구조:
- 섹션 타이틀: "전문 분야"
- 3개 카드:
  1. 깔끔한 코드
     - 아이콘: Code2
     - 설명: "유지보수 가능하고 우아한 솔루션 작성"
  2. 컴포넌트 아키텍처
     - 아이콘: Boxes
     - 설명: "확장 가능하고 재사용 가능한 시스템 구축"
  3. 성능 최적화
     - 아이콘: Zap
     - 설명: "속도와 효율성을 위한 최적화"

스타일:
- 3단 그리드 (모바일 1단)
- Card 컴포넌트 활용
- hover 시 scale 효과
- 아이콘 gradient 배경

패키지:
- @repo/ui/components/card
- @repo/ui/components/badge
- lucide-react (Code2, Boxes, Zap)
- framer-motion
```

---

## 📦 Phase 3: Turborepo 문서 페이지

### Task 3.1: 문서 메타데이터 설정

**위치:** `apps/web/src/lib/docs.ts`

**프롬프트:**

```
문서 메타데이터와 유틸리티 함수를 만들어줘:

타입 정의:
- DocCategory: { id, title, items: DocItem[] }
- DocItem: { id, title, href, description? }

데이터:
- DOCS_CATEGORIES 배열로 전체 문서 구조 정의
- 카테고리: 개요, UI 컴포넌트, Hooks, API Client, Modal System

함수:
- getDocBySlug(slug: string): DocItem | undefined
- getDocCategory(categoryId: string): DocCategory | undefined
- getAllDocPaths(): string[]

TypeScript로 엄격한 타입 정의
```

---

### Task 3.2: UI 컴포넌트 문서 템플릿

**위치:** `apps/web/src/components/features/docs/ComponentDoc.tsx`

**프롬프트:**

```
컴포넌트 문서 템플릿을 만들어줘:

Props:
- title: string
- description: string
- installation?: string
- usage: string (코드 예제)
- props?: { name, type, description, default? }[]
- examples?: { title, code, description }[]

구조:
- 타이틀 + 설명
- 설치 방법 (Tabs로 pnpm/npm/yarn 표시)
- 사용법 코드 블록
- Props 테이블 (Table 컴포넌트)
- 예제 섹션 (Tabs로 여러 예제)

스타일:
- prose 스타일링
- 코드 블록 syntax highlighting
- 복사 버튼 포함

패키지:
- @repo/ui/components/tabs
- @repo/ui/components/table
- @repo/ui/components/card
- @repo/ui/components/button
- lucide-react (Copy, Check)
```

---

### Task 3.3: Button 문서 페이지

**위치:** `apps/web/src/app/docs/ui/button/page.tsx`

**프롬프트:**

```
Button 컴포넌트 문서 페이지를 만들어줘:

내용:
- 제목: "Button"
- 설명: "클릭 가능한 버튼 컴포넌트입니다. 다양한 variant와 size를 지원합니다."
- 설치: "@repo/ui/components/button에서 가져오기"
- 사용법 코드 예제
- Props 테이블:
  - variant: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  - size: "default" | "sm" | "lg" | "icon"
  - disabled: boolean
  - onClick: function
- 예제:
  1. 기본 버튼들
  2. 아이콘과 함께
  3. 로딩 상태
  4. 버튼 그룹

ComponentDoc 컴포넌트 활용하여 구성
한국어로 작성
```

---

### Task 3.4: useDebounce Hook 문서 페이지

**위치:** `apps/web/src/app/docs/hooks/use-debounce/page.tsx`

**프롬프트:**

````
useDebounce 훅 문서 페이지를 만들어줘:

내용:
- 제목: "useDebounce"
- 설명: "값의 업데이트를 지연시켜 불필요한 리렌더링을 방지합니다."
- 사용 사례: "검색 인풋, API 호출 최적화"
- 설치: "@repo/hooks에서 가져오기"
- 사용법:
  ```tsx
  const debouncedValue = useDebounce(value, 500)
````

- Parameters:
  - value: any - 디바운스할 값
  - delay: number - 지연 시간(ms)
- 예제:
  1. 검색 인풋
  2. API 호출 최적화
  3. 실시간 검증

실제 동작하는 데모 포함
한국어로 작성

```

---

## 🎨 Phase 4: 프로젝트 페이지

### Task 4.1: 프로젝트 카드 컴포넌트
**위치:** `apps/web/src/components/features/projects/ProjectCard.tsx`

**프롬프트:**
```

프로젝트 카드 컴포넌트를 만들어줘:

Props:

- title: string
- description: string
- image: string
- tags: string[]
- github?: string
- demo?: string
- featured?: boolean

구조:

- Card 컴포넌트 기반
- 상단: 프로젝트 이미지 (next/image)
- 중앙: 타이틀 + 설명
- 하단:
  - Badge로 태그 표시
  - GitHub/데모 링크 버튼

스타일:

- hover 시 scale + shadow 효과
- featured 프로젝트는 gradient border
- 이미지 aspect-ratio 16:9

패키지:

- @repo/ui/components/card
- @repo/ui/components/badge
- @repo/ui/components/button
- next/image
- lucide-react (Github, ExternalLink)

```

---

### Task 4.2: 프로젝트 목록 페이지
**위치:** `apps/web/src/app/projects/page.tsx`

**프롬프트:**
```

프로젝트 목록 페이지를 만들어줘:

구조:

- 페이지 타이틀: "프로젝트"
- 서브타이틀: "제가 작업한 프로젝트들입니다"
- Tabs로 필터링:
  - "전체"
  - "웹 앱"
  - "라이브러리"
  - "오픈소스"
- ProjectCard 그리드 (3단, 모바일 1단)

더미 데이터:

- 프로젝트 4-6개 정도
- 다양한 태그: React, Next.js, TypeScript, Tailwind, Turborepo 등

애니메이션:

- 카드 stagger fade-in
- 탭 전환 시 부드러운 트랜지션

패키지:

- @repo/ui/components/tabs
- ProjectCard 컴포넌트
- framer-motion

```

---

## 📞 Phase 5: 연락 페이지

### Task 5.1: 연락 폼 컴포넌트
**위치:** `apps/web/src/components/features/contact/ContactForm.tsx`

**프롬프트:**
```

연락 폼 컴포넌트를 만들어줘:

필드:

- 이름 (필수)
- 이메일 (필수)
- 제목 (필수)
- 메시지 (필수, textarea)

기능:

- React Hook Form + Zod 검증
- 제출 시 로딩 상태
- 성공/에러 메시지 표시 (AlertModal 사용)
- @repo/hooks/useLoading 활용

스타일:

- Card 컴포넌트로 감싸기
- 깔끔한 폼 레이아웃
- 에러 메시지 표시

패키지:

- @repo/ui/components/card
- @repo/ui/components/button
- @repo/ui/components/input (shadcn)
- @repo/ui/components/textarea (shadcn)
- @repo/modal (AlertModal, showGlobalModal)
- @repo/hooks/useLoading
- react-hook-form
- zod

```

---

### Task 5.2: 연락 정보 섹션
**위치:** `apps/web/src/components/features/contact/ContactInfo.tsx`

**프롬프트:**
```

연락 정보 섹션을 만들어줘:

구조:

- 섹션 타이틀: "연락처"
- Card 3개:
  1. 이메일
     - 아이콘: Mail
     - 텍스트: example@email.com
  2. GitHub
     - 아이콘: Github
     - 링크: github.com/username
  3. LinkedIn
     - 아이콘: Linkedin
     - 링크: linkedin.com/in/username

스타일:

- 3단 그리드 (모바일 1단)
- hover 시 배경색 변경
- 아이콘 + 텍스트 중앙 정렬

패키지:

- @repo/ui/components/card
- lucide-react (Mail, Github, Linkedin)

```

---

### Task 5.3: 연락 페이지
**위치:** `apps/web/src/app/contact/page.tsx`

**프롬프트:**
```

연락 페이지를 만들어줘:

구조:

- 페이지 타이틀: "연락하기"
- 서브타이틀: "프로젝트나 협업에 관심이 있으시다면 연락주세요"
- 2단 레이아웃:
  - 왼쪽: ContactForm
  - 오른쪽: ContactInfo

스타일:

- max-w-6xl 컨테이너
- 적절한 간격과 패딩
- 부드러운 fade-in 애니메이션

패키지:

- ContactForm 컴포넌트
- ContactInfo 컴포넌트
- framer-motion

```

---

## 🎯 Phase 6: 최적화 & 마무리

### Task 6.1: 메타데이터 및 SEO 설정
**위치:** `apps/web/src/app/layout.tsx`

**프롬프트:**
```

메타데이터와 SEO를 설정해줘:

Metadata:

- title: "프론트엔드 개발자 포트폴리오"
- description: "React, Next.js, TypeScript로 현대적인 웹을 만드는 개발자입니다"
- keywords: React, Next.js, TypeScript, Tailwind, Frontend
- Open Graph 이미지
- Twitter 카드

추가:

- Google Analytics (선택)
- Favicon 설정
- robots.txt
- sitemap.xml

Next.js 15 Metadata API 사용

```

---

### Task 6.2: 404 페이지
**위치:** `apps/web/src/app/not-found.tsx`

**프롬프트:**
```

404 페이지를 만들어줘:

구조:

- 중앙 정렬
- 404 큰 텍스트
- "페이지를 찾을 수 없습니다" 메시지
- "홈으로 돌아가기" 버튼
- 귀여운 일러스트 또는 아이콘

스타일:

- min-h-screen
- 부드러운 애니메이션

패키지:

- @repo/ui/components/button
- lucide-react (Home, SearchX)
- framer-motion

```

---

### Task 6.3: 로딩 상태
**위치:** `apps/web/src/app/loading.tsx`

**프롬프트:**
```

글로벌 로딩 컴포넌트를 만들어줘:

구조:

- 중앙 정렬
- Spinner 또는 skeleton
- "로딩 중..." 텍스트

스타일:

- min-h-screen
- 부드러운 fade-in

Suspense boundary로 사용됨

```

---

### Task 6.4: 반응형 테스트 및 최적화
**프롬프트:**
```

전체 사이트를 다음 관점에서 검토하고 최적화해줘:

체크리스트:

1. 모바일/태블릿/데스크톱 반응형 확인
2. 다크모드 전환 동작 확인
3. 이미지 최적화 (next/image)
4. 폰트 최적화 (next/font)
5. 접근성 (a11y):
   - 시맨틱 HTML
   - ARIA 레이블
   - 키보드 네비게이션
6. 성능:
   - Core Web Vitals
   - 불필요한 리렌더링 제거
   - 코드 스플리팅
7. TypeScript 에러 0개 확인
8. ESLint 경고 해결
9. 모든 링크 동작 확인
10. 폼 검증 테스트

pnpm build && pnpm typecheck 실행하여 확인

````

---

## ✅ 최종 체크리스트

```bash
# 빌드 확인
pnpm build

# 타입 체크
pnpm --filter web typecheck

# 린트
pnpm lint

# 포맷팅
pnpm format

# 개발 서버 실행
pnpm dev
````

---

## 📝 추가 개선 사항 (선택)

### 선택 1: 블로그 섹션

- MDX 지원
- 포스트 목록/상세 페이지
- 태그/카테고리 필터링

### 선택 2: 인터랙티브 데모

- 실시간 코드 에디터
- 컴포넌트 playground

### 선택 3: 애니메이션 강화

- Framer Motion variants 활용
- 스크롤 기반 애니메이션
- 페이지 전환 효과

### 선택 4: 다국어 지원

- i18n 설정
- 한국어/영어 전환
