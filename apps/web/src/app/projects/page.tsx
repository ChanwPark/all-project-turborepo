'use client';

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@repo/ui/components/tabs';
import { motion } from 'framer-motion';
import { useState } from 'react';

import { ProjectCard } from '@/components/features/projects/ProjectCard';

type ProjectCategory = 'all' | 'web' | 'library' | 'opensource';

const projects = [
  {
    id: 1,
    title: 'Turborepo 포트폴리오',
    description:
      'Next.js 15와 Turborepo를 활용한 모노레포 기반 포트폴리오 사이트',
    image: '🚀',
    tags: ['Next.js', 'TypeScript', 'Turborepo', 'shadcn/ui'],
    category: 'web' as const,
    github: 'https://github.com',
    demo: 'https://demo.com',
    featured: true,
  },
  {
    id: 2,
    title: 'UI 컴포넌트 라이브러리',
    description: '재사용 가능한 React 컴포넌트 시스템',
    image: '🎨',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Radix UI'],
    category: 'library' as const,
    github: 'https://github.com',
  },
  {
    id: 3,
    title: 'E-commerce 플랫폼',
    description: '현대적인 전자상거래 웹 애플리케이션',
    image: '🛒',
    tags: ['Next.js', 'React Query', 'Zustand', 'Stripe'],
    category: 'web' as const,
    demo: 'https://demo.com',
  },
  {
    id: 4,
    title: 'React Hooks 컬렉션',
    description: '실무에서 자주 사용하는 커스텀 훅 모음',
    image: '🪝',
    tags: ['React', 'TypeScript', 'Hooks'],
    category: 'library' as const,
    github: 'https://github.com',
    featured: true,
  },
  {
    id: 5,
    title: '오픈소스 기여',
    description: '다양한 오픈소스 프로젝트 기여 활동',
    image: '⭐',
    tags: ['Open Source', 'TypeScript', 'React'],
    category: 'opensource' as const,
    github: 'https://github.com',
  },
  {
    id: 6,
    title: '블로그 플랫폼',
    description: 'MDX 기반의 개발자 블로그 플랫폼',
    image: '📝',
    tags: ['Next.js', 'MDX', 'TypeScript'],
    category: 'web' as const,
    demo: 'https://demo.com',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory>('all');

  const filteredProjects =
    category === 'all'
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-4">
            프로젝트
          </h1>
          <p
            className="text-xl text-muted-foreground"
            data-testid="projects-subtitle">
            제가 작업한 프로젝트들입니다
          </p>
        </motion.div>

        <Tabs
          value={category}
          onValueChange={(v) => setCategory(v as ProjectCategory)}
          className="mb-12">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4">
            <TabsTrigger value="all" data-testid="filter-tab-all">
              전체
            </TabsTrigger>
            <TabsTrigger value="web" data-testid="filter-tab-web">
              웹 앱
            </TabsTrigger>
            <TabsTrigger value="library" data-testid="filter-tab-library">
              라이브러리
            </TabsTrigger>
            <TabsTrigger value="opensource" data-testid="filter-tab-opensource">
              오픈소스
            </TabsTrigger>
          </TabsList>

          <TabsContent value={category} className="mt-12">
            <motion.div
              key={category}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              data-testid="projects-grid"
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <motion.div key={project.id} variants={itemVariants}>
                  <ProjectCard {...project} />
                </motion.div>
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
