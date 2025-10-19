'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@repo/ui/components/accordion';
import { ScrollArea } from '@repo/ui/components/scroll-area';
import { cn } from '@repo/ui/lib/utils';
import { DOCS_CATEGORIES } from '@/lib/docs';

interface DocsSidebarProps {
  className?: string;
  isMobile?: boolean;
  onItemClick?: () => void;
}

export function DocsSidebar({ className, isMobile, onItemClick }: DocsSidebarProps) {
  const pathname = usePathname();

  const defaultValue = DOCS_CATEGORIES.find((category) =>
    category.items.some((item) => item.href === pathname)
  )?.id;

  return (
    <aside
      className={cn('w-full', className)}
      data-testid={isMobile ? 'docs-sidebar-mobile' : 'docs-sidebar-desktop'}
    >
      <ScrollArea className="h-full py-6 pr-6">
        <div data-testid="docs-sidebar" className="space-y-4">
          <h4 className="mb-1 px-2 text-sm font-semibold">문서</h4>
          <Accordion type="single" collapsible defaultValue={defaultValue} className="w-full">
            {DOCS_CATEGORIES.map((category) => (
              <AccordionItem key={category.id} value={category.id}>
                <AccordionTrigger
                  className="px-2 py-2 text-sm font-medium hover:no-underline"
                  data-testid={isMobile ? `mobile-category-${category.id}` : `category-${category.id}`}
                >
                  {category.title}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-1 pb-2">
                    {category.items.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={onItemClick}
                        className={cn(
                          'group flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-accent',
                          pathname === item.href && 'bg-accent font-medium'
                        )}
                      >
                        <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span>{item.title}</span>
                      </Link>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </ScrollArea>
    </aside>
  );
}
