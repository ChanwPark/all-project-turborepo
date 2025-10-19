'use client';

import { motion } from 'framer-motion';
import { Code2, Boxes, Zap, type LucideIcon } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/components/card';

interface ExpertiseItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const expertiseItems: ExpertiseItem[] = [
  {
    icon: Code2,
    title: '깔끔한 코드',
    description: '유지보수 가능하고 우아한 솔루션 작성',
  },
  {
    icon: Boxes,
    title: '컴포넌트 아키텍처',
    description: '확장 가능하고 재사용 가능한 시스템 구축',
  },
  {
    icon: Zap,
    title: '성능 최적화',
    description: '속도와 효율성을 위한 최적화',
  },
];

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

export function ExpertiseSection() {
  return (
    <section data-testid="expertise-section" className="py-24 bg-accent/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              data-testid="expertise-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
            >
              전문 분야
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              다음 영역에서 뛰어난 역량을 발휘합니다
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {expertiseItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} variants={itemVariants}>
                  <Card
                    data-testid="expertise-card"
                    className="h-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  >
                    <CardHeader>
                      <div
                        data-testid="expertise-icon"
                        className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center mb-4"
                      >
                        <Icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <CardTitle data-testid="expertise-card-title">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription data-testid="expertise-card-description" className="text-base">
                        {item.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
