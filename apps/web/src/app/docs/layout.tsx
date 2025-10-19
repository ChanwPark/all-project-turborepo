'use client';

import { Button } from '@repo/ui/components/button';
import { Sheet, SheetContent, SheetTrigger } from '@repo/ui/components/sheet';
import { Menu } from 'lucide-react';
import { useState } from 'react';


import { DocsSidebar } from '@/components/features/docs/DocsSidebar';
import { useIsMobile } from '@/hooks/use-mobile';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex w-full">
      {!isMobile && (
        <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 flex-shrink-0 border-r">
          <DocsSidebar />
        </aside>
      )}

      {isMobile && (
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="fixed left-4 top-20 z-40 md:hidden"
              data-testid="docs-sidebar-toggle"
              aria-label="문서 메뉴 열기">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <DocsSidebar isMobile onItemClick={() => setSidebarOpen(false)} />
          </SheetContent>
        </Sheet>
      )}

      <main className="flex-1 min-w-0" data-testid="docs-content">
        <div className="mx-auto max-w-3xl px-8 py-12">{children}</div>
      </main>

      <aside className="hidden xl:block w-64 flex-shrink-0 border-l">
        <div
          data-testid="table-of-contents"
          className="sticky top-16 h-[calc(100vh-4rem)] px-6 py-8">
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            이 페이지에서
          </h4>
          {/* TOC content will be rendered by individual doc pages */}
        </div>
      </aside>
    </div>
  );
}
