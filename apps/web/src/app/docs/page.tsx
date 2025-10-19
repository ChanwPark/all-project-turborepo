export default function DocsPage() {
  return (
    <div className="prose dark:prose-invert max-w-none prose-headings:scroll-mt-24 prose-h1:text-4xl prose-h1:font-bold prose-h1:tracking-tight prose-h2:text-2xl prose-h2:font-semibold prose-h2:tracking-tight prose-h2:mt-12 prose-h2:mb-4 prose-h3:text-xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-3 prose-p:text-base prose-p:leading-7 prose-p:text-muted-foreground prose-lead:text-xl prose-lead:leading-8 prose-lead:text-foreground/90 prose-ul:my-6 prose-li:my-2">
      <h1>문서</h1>
      <p className="lead">
        Turborepo 기반의 모노레포 프로젝트 문서입니다. 재사용 가능한 컴포넌트, 훅, 유틸리티를 제공합니다.
      </p>

      <h2>시작하기</h2>
      <p>
        왼쪽 사이드바에서 원하는 문서를 선택하여 탐색할 수 있습니다.
      </p>

      <h3>주요 기능</h3>
      <ul>
        <li>shadcn/ui 기반의 UI 컴포넌트</li>
        <li>재사용 가능한 React Hooks</li>
        <li>타입 안전한 API Client</li>
        <li>강력한 Modal 시스템</li>
      </ul>
    </div>
  );
}
