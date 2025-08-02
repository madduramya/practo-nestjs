import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly appointmentsService: AppointmentsService) {}

  @Post()
  book(@Body() dto: CreateAppointmentDto) {
    return this.appointmentsService.book(dto);
  }

  @Get('by-caregiver')
  findByCaregiver(@Query('caregiverId') id: string) {
    return this.appointmentsService.findByCaregiver(id);
  }

  @Get('by-resident')
  findByResident(@Query('residentId') id: string) {
    return this.appointmentsService.findByResident(id);
  }
}
