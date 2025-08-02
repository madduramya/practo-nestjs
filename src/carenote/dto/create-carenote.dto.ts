import { IsUUID, IsString } from 'class-validator';

export class CreateCareNoteDto {
  @IsUUID()
  caregiverId: string;

  @IsUUID()
  residentId: string;

  @IsString()
  note: string;
}
