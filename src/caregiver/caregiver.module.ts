import { Module } from '@nestjs/common';
import { CaregiverController } from './caregiver.controller';
import { CaregiverService } from './caregiver.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Caregiver } from './caregiver.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Caregiver])
  ],
  controllers: [CaregiverController],
  providers: [CaregiverService],
  exports:[CaregiverService]
})
export class CaregiverModule {}
