import { IsInt, IsString, IsOptional, IsUrl, IsDateString } from 'class-validator';

export class CreateProfileDto {
  @IsInt()
  userId: number;

  @IsString()
  fullName: string;

  @IsOptional()
  @IsDateString()
  birthDate?: string;

  @IsOptional()
  @IsUrl()
  avatarUrl?: string;
}
