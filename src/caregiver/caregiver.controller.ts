import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { CaregiverService } from './caregiver.service';
import { CreateCaregiverDto } from '../caregiver/dto/create-caregiver.dto';

@Controller('caregivers')
export class CaregiverController {
  constructor(private readonly caregiverService: CaregiverService) {}

  @Post()
  create(@Body() dto: CreateCaregiverDto) {
    return this.caregiverService.create(dto);
  }

  @Get()
  findAll(@Query('city') city?: string) {
    return this.caregiverService.findAvailable(city);
  }
}
