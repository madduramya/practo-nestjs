import { Module } from '@nestjs/common';
import { ResidentsController } from './residents.controller';
import { ResidentsService } from './residents.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Residents } from './residents.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Residents])
  ],
  controllers: [ResidentsController],
  providers: [ResidentsService],
  exports: [ResidentsService]
})
export class ResidentsModule {}
