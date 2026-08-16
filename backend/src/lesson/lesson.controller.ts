import { Controller, Get, Post, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreateCommentDto } from './dto/create-comment-dto';
import { LessonService } from './lesson.service';

@Controller('lesson')
export class LessonController {
  constructor(private readonly lessonService: LessonService) {}

  @Get()
  getLesson() {
    return this.lessonService.getLesson();
  }

  @Get('comments')
  getComments() {
    return this.lessonService.getComments();
  }

  @Post('comments')
  @UsePipes(new ValidationPipe())
  addComment(@Body() createCommentDto: CreateCommentDto) {
    return this.lessonService.addComment(createCommentDto);
  }
}