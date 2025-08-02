import { IsString } from 'class-validator';

export class CreateCaregiverDto {
  @IsString()
  name: string;

  @IsString()
  specialization: string;

  @IsString()
  city: string;
}
