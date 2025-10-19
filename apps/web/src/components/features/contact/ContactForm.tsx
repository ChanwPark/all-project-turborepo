'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@repo/ui/components/button';
import { Input } from '@repo/ui/components/input';
import { Textarea } from '@repo/ui/components/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@repo/ui/components/card';
import { showGlobalModal } from '@repo/modal';
import { AlertModal } from '@repo/modal';

const contactSchema = z.object({
  name: z.string().min(1, '이름을 입력해주세요'),
  email: z
    .string()
    .min(1, '이메일을 입력해주세요')
    .email('유효한 이메일 주소를 입력해주세요'),
  subject: z.string().min(1, '제목을 입력해주세요'),
  message: z.string().min(10, '메시지는 최소 10자 이상 입력해주세요'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true);

    try {
      // 실제 API 호출 대신 시뮬레이션
      await new Promise((resolve) => setTimeout(resolve, 1500));

      await showGlobalModal(AlertModal, {
        title: '전송 완료',
        desc: '메시지가 성공적으로 전송되었습니다. 빠른 시일 내에 답변드리겠습니다.',
      });

      reset();
    } catch (error) {
      await showGlobalModal(AlertModal, {
        title: '전송 실패',
        desc: '메시지 전송에 실패했습니다. 다시 시도해주세요.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card data-testid="contact-form">
      <CardHeader>
        <CardTitle>메시지 보내기</CardTitle>
        <CardDescription>궁금하신 점이나 문의사항을 남겨주세요</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              이름
            </label>
            <Input
              id="name"
              data-testid="name-input"
              placeholder="홍길동"
              {...register('name')}
              aria-invalid={errors.name ? 'true' : 'false'}
            />
            {errors.name && (
              <p
                className="text-sm text-destructive mt-1"
                data-testid="field-error">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              이메일
            </label>
            <Input
              id="email"
              type="email"
              data-testid="email-input"
              placeholder="example@email.com"
              {...register('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            {errors.email && (
              <p
                className="text-sm text-destructive mt-1"
                data-testid="field-error">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium mb-2">
              제목
            </label>
            <Input
              id="subject"
              data-testid="subject-input"
              placeholder="문의 제목"
              {...register('subject')}
              aria-invalid={errors.subject ? 'true' : 'false'}
            />
            {errors.subject && (
              <p
                className="text-sm text-destructive mt-1"
                data-testid="field-error">
                {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              메시지
            </label>
            <Textarea
              id="message"
              data-testid="message-input"
              placeholder="문의 내용을 입력해주세요"
              rows={6}
              {...register('message')}
              aria-invalid={errors.message ? 'true' : 'false'}
            />
            {errors.message && (
              <p
                className="text-sm text-destructive mt-1"
                data-testid="field-error">
                {errors.message.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            data-testid="submit-button"
            className="w-full"
            disabled={isLoading}>
            {isLoading ? '전송 중...' : '메시지 전송'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
