'use client';


import { Badge } from '@repo/ui/components/badge';
import { Button } from '@repo/ui/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@repo/ui/components/card';
import { cn } from '@repo/ui/lib/utils';
import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export interface ProjectCardProperties {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  github,
  demo,
  featured,
}: ProjectCardProperties) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
      <Card
        data-testid="project-card"
        data-featured={featured}
        className={cn(
          'h-full overflow-hidden transition-all duration-300 hover:shadow-xl',
          featured && 'border-2 border-primary'
        )}>
        <div className="relative aspect-video overflow-hidden bg-muted">
          <div
            data-testid="project-image"
            className={cn(
              'w-full h-full flex items-center justify-center text-6xl',
              image.startsWith('http')
                ? ''
                : 'bg-gradient-to-br from-primary/20 to-primary/5'
            )}>
            {image.startsWith('http') ? (
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
              />
            ) : (
              image
            )}
          </div>
          {featured && (
            <div className="absolute top-2 right-2">
              <Badge variant="default">Featured</Badge>
            </div>
          )}
        </div>

        <CardHeader>
          <CardTitle data-testid="project-title">{title}</CardTitle>
          <CardDescription data-testid="project-description">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" data-testid="project-tag">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>

        <CardFooter className="flex gap-2">
          {github && (
            <Button
              variant="outline"
              size="sm"
              asChild
              data-testid="github-link">
              <Link href={github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Link>
            </Button>
          )}
          {demo && (
            <Button variant="default" size="sm" asChild data-testid="demo-link">
              <Link href={demo} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Demo
              </Link>
            </Button>
          )}
        </CardFooter>
      </Card>
    </motion.div>
  );
}
