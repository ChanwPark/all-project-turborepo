'use client';

import { motion } from 'framer-motion';

import { Avatar, AvatarFallback } from '@repo/ui/components/avatar';
import { Card, CardContent } from '@repo/ui/components/card';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export function AboutSection() {
  return (
    <section data-testid="about-section" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-12 lg:grid-cols-2 items-center max-w-6xl mx-auto">
          <motion.div variants={itemVariants} className="space-y-6">
            <h2
              data-testid="about-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl">
              기술에 열정을 가진 개발자입니다
            </h2>

            <div
              data-testid="about-description"
              className="space-y-4 text-muted-foreground">
              <p>
                사용자 경험을 최우선으로 생각하며, 확장 가능하고 유지보수가 쉬운
                코드를 작성하는 것을 목표로 합니다.
              </p>

              <p>
                React, Next.js, TypeScript를 주로 사용하며, 모노레포 아키텍처와
                컴포넌트 기반 개발에 깊은 관심을 가지고 있습니다.
              </p>

              <p>
                끊임없이 배우고 성장하며, 팀과 함께 더 나은 제품을 만들어가는
                것을 즐깁니다.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={imageVariants}
            className="flex justify-center lg:justify-end">
            <Card className="w-full max-w-md">
              <CardContent className="p-8">
                <div className="flex flex-col items-center space-y-6">
                  <Avatar data-testid="about-avatar" className="h-48 w-48">
                    <AvatarFallback className="text-6xl bg-gradient-to-br from-primary/20 to-primary/5">
                      👨‍💻
                    </AvatarFallback>
                  </Avatar>

                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold">개발자</h3>
                    <p className="text-sm text-muted-foreground">
                      Frontend Developer
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 w-full pt-4 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold">5+</div>
                      <div className="text-xs text-muted-foreground">
                        프로젝트
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">10+</div>
                      <div className="text-xs text-muted-foreground">
                        컴포넌트
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">3+</div>
                      <div className="text-xs text-muted-foreground">
                        년 경험
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
