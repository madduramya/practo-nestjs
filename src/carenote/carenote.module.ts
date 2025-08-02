import { Module } from '@nestjs/common';
import { CareNotesController } from './carenote.controller';
import { CareNotesService } from './carenotes.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CareNote } from './carenote.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CareNote])
  ],
  controllers: [CareNotesController],
  providers: [CareNotesService],
  exports: [CareNotesService]
})
export class CarenoteModule {}
