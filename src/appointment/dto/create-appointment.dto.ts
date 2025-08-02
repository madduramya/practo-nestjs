import { IsUUID, IsDateString } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID()
  residentId: string;

  @IsUUID()
  caregiverId: string;

  @IsDateString()
  appointmentTime: string;
}
