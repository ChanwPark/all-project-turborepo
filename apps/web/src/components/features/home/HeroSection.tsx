'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Button, buttonVariants } from '@repo/ui/components/button';
import { Card, CardContent } from '@repo/ui/components/card';
import { cn } from '@repo/ui/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
    },
  }),
};

export function HeroSection() {
  return (
    <section
      data-testid="hero-section"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-accent/20"
    >
      <div className="container mx-auto px-4 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center"
        >
          <div className="space-y-6">
            <motion.p
              variants={itemVariants}
              data-testid="hero-greeting"
              className="text-lg font-medium text-muted-foreground"
            >
              안녕하세요, 저는 개발자입니다
            </motion.p>

            <motion.h1
              variants={itemVariants}
              data-testid="hero-title"
              className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
            >
              프론트엔드 개발자
            </motion.h1>

            <motion.p
              variants={itemVariants}
              data-testid="hero-subtitle"
              className="text-xl text-muted-foreground max-w-2xl"
            >
              확장 가능한 UI와 깔끔한 코드로 현대적인 웹 경험을 만듭니다 💻✨
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
              <Link
                href="/projects"
                data-testid="cta-projects"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'group'
                )}
              >
                프로젝트 보기
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/docs"
                data-testid="cta-docs"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' })
                )}
              >
                문서 둘러보기
              </Link>
            </motion.div>
          </div>

          <div data-testid="hero-image-grid" className="grid grid-cols-2 gap-4">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                custom={i}
                variants={imageVariants}
                initial="hidden"
                animate="visible"
                className={cn(i === 3 && 'col-span-2')}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div
                      data-testid="hero-image"
                      className={cn(
                        'bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center',
                        i === 3 ? 'h-48' : 'h-64'
                      )}
                    >
                      <span className="text-6xl">{i === 1 ? '🚀' : i === 2 ? '⚡' : '🎨'}</span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
