import { Injectable } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment-dto';

export interface Comment {
  id: string;
  author: string;
  content: string;
  createdAt: Date;
}

@Injectable()
export class LessonService {
  private comments: Comment[] = [];

  getLesson() {
    return {
      title: 'Introdução ao NextJs',
      description: 'Aprenda os conceitos básicos do Next.js!',
      videoUrl: 'https://www.youtube.com/embed/slmtdlWNwcE?si=_BcRxskWuHgER3m-',
      topics: [
        'O que é NextJs?',
        'Entendendo a estrutura',
        'Criar uma aplicação',
        'Vercel',
      ],
    };
  }

  getComments(): Comment[] {
    return this.comments;
  }

  addComment(dto: CreateCommentDto): Comment {
    const newComment: Comment = {
      id: Math.random().toString(36).substring(2, 9),
      author: dto.author,
      content: dto.content,
      createdAt: new Date(),
    };
    this.comments.push(newComment);
    return newComment;
  }
}