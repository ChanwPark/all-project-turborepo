'use client';

import { Mail, Github, Linkedin } from 'lucide-react';
import Link from 'next/link';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@repo/ui/components/card';

const contactInfo = [
  {
    icon: Mail,
    title: '이메일',
    description: '이메일로 연락주세요',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
  },
  {
    icon: Github,
    title: 'GitHub',
    description: '프로젝트를 확인하세요',
    value: 'github.com/yourusername',
    href: 'https://github.com/yourusername',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn',
    description: '연결해요',
    value: 'linkedin.com/in/yourusername',
    href: 'https://linkedin.com/in/yourusername',
  },
];

export function ContactInfo() {
  return (
    <div data-testid="contact-info" className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-2">연락처 정보</h2>
        <p className="text-muted-foreground">
          다양한 방법으로 연락주실 수 있습니다
        </p>
      </div>

      <div className="space-y-4">
        {contactInfo.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} data-testid="contact-info-card">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/10 p-2">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.value}
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
