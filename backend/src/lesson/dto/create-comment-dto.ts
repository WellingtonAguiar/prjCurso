import { IsNotEmpty, IsString, IsEmail } from 'class-validator';

export class CreateCommentDto {
  @IsNotEmpty({ message: 'O nome é obrigatório' })
  @IsString()
  author: string;

  @IsNotEmpty({ message: 'O e-mail é obrigatório' })
  @IsEmail({}, { message: 'E-mail inválido' })
  email: string;

  @IsNotEmpty({ message: 'O comentário não pode ser vazio' })
  @IsString()
  content: string;
}