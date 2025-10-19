'use client';

import { Button } from '@repo/ui/components/button';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import Link from 'next/link';


export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-9xl font-bold tracking-tight">404</h1>
            <h2 className="text-3xl font-semibold">
              페이지를 찾을 수 없습니다
            </h2>
            <p className="text-lg text-muted-foreground">
              요청하신 페이지가 존재하지 않거나 이동되었습니다.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="mr-2 h-5 w-5" />
                홈으로 돌아가기
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              onClick={() => globalThis.history.back()}>
              <button type="button">
                <ArrowLeft className="mr-2 h-5 w-5" />
                이전 페이지
              </button>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="pt-8">
            <p className="text-sm text-muted-foreground">
              문제가 계속되면{' '}
              <Link href="/contact" className="text-primary hover:underline">
                연락
              </Link>
              해 주세요.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
