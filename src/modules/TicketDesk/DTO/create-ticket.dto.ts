/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  IsNumber,
  IsString,
  IsEnum,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';

export enum Status {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  CLOSED = 'CLOSED',
}

export class CreateTicketDTO {
  @IsNumber()
  id?: number;

  @IsString()
  @MinLength(3)
  @MaxLength(50)
  title?: string;

  @IsString()
  @MinLength(10)
  @MaxLength(500)
  description?: string;

  @IsEnum(Status)
  status?: Status;

  @IsString()
  priority?: string;

  @IsString()
  @MinLength(3)
  reporter?: string;

  @IsString()
  @IsOptional()
  assignee?: string;

  @IsString()
  createdAt?: string;

  @IsString()
  updatedAt?: string;
}
