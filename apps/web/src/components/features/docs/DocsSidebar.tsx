'use client';


import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@repo/ui/components/accordion';
import { ScrollArea } from '@repo/ui/components/scroll-area';
import { cn } from '@repo/ui/lib/utils';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { DOCS_CATEGORIES } from '@/lib/docs';

interface DocsSidebarProps {
  className?: string;
  isMobile?: boolean;
  onItemClick?: () => void;
}

export function DocsSidebar({
  className,
  isMobile,
  onItemClick,
}: DocsSidebarProps) {
  const pathname = usePathname();

  const defaultValue = DOCS_CATEGORIES.find((category) =>
    category.items.some((item) => item.href === pathname)
  )?.id;

  return (
    <aside
      className={cn('w-full', className)}
      data-testid={isMobile ? 'docs-sidebar-mobile' : 'docs-sidebar-desktop'}>
      <ScrollArea className="h-full px-6 py-8">
        <div data-testid="docs-sidebar" className="space-y-6">
          <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            문서
          </h4>
          <Accordion
            type="single"
            collapsible
            defaultValue={defaultValue}
            className="w-full space-y-4">
            {DOCS_CATEGORIES.map((category) => (
              <AccordionItem
                key={category.id}
                value={category.id}
                className="border-none">
                <AccordionTrigger
                  className="px-3 py-2 text-sm font-semibold hover:no-underline hover:bg-accent/50 rounded-md transition-colors"
                  data-testid={
                    isMobile
                      ? `mobile-category-${category.id}`
                      : `category-${category.id}`
                  }>
                  {category.title}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-1 space-y-0.5 pb-2">
                    {category.items.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={onItemClick}
                        className={cn(
                          'group flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200',
                          'hover:bg-accent hover:text-accent-foreground',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                          pathname === item.href
                            ? 'bg-accent text-accent-foreground font-medium'
                            : 'text-muted-foreground hover:text-foreground'
                        )}>
                        <ChevronRight
                          className={cn(
                            'h-3 w-3 transition-all duration-200',
                            pathname === item.href
                              ? 'opacity-100'
                              : 'opacity-0 group-hover:opacity-60'
                          )}
                        />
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
