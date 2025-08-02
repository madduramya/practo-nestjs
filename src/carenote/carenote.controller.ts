import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { CareNotesService } from './carenotes.service';
import { CreateCareNoteDto } from './dto/create-carenote.dto';

@Controller('care-notes')
export class CareNotesController {
  constructor(private readonly careNotesService: CareNotesService) {}

  @Post()
  addNote(@Body() dto: CreateCareNoteDto) {
    return this.careNotesService.addNote(dto);
  }

  @Get()
  findForResident(@Query('residentId') id: string) {
    return this.careNotesService.findForResident(id);
  }
}
