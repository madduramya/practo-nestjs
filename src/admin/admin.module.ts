import { Module } from '@nestjs/common';
import { AdminsController } from './admin.controller';
import { AdminsService } from './admin.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Admin } from './admin.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([Admin])
  ],
  controllers: [AdminsController],
  providers: [AdminsService],
  exports: [AdminsService]
})
export class AdminModule {}
