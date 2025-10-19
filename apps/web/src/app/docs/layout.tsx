'use client';

import { Menu } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@repo/ui/components/button';
import { Sheet, SheetContent, SheetTrigger } from '@repo/ui/components/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { DocsSidebar } from '@/components/features/docs/DocsSidebar';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        {!isMobile && (
          <div className="w-60 flex-shrink-0">
            <DocsSidebar />
          </div>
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

        <main className="flex-1 max-w-4xl" data-testid="docs-content">
          {children}
        </main>

        <div className="hidden xl:block w-52 flex-shrink-0">
          <div data-testid="table-of-contents" className="sticky top-20">
            <h4 className="mb-4 text-sm font-semibold">이 페이지에서</h4>
            {/* TOC content will be rendered by individual doc pages */}
          </div>
        </div>
      </div>
    </div>
  );
}
