import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CaregiverModule } from './caregiver/caregiver.module';
import { AppointmentModule } from './appointment/appointment.module';
import { CarenoteModule } from './carenote/carenote.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Caregiver } from './caregiver/caregiver.entity';
import { Appointment } from './appointment/appointment.entity';
import { CareNote } from './carenote/carenote.entity';
import { ResidentsModule } from './residents/residents.module';
import { AdminModule } from './admin/admin.module';
import { Admin } from './admin/admin.entity';
import { Residents } from './residents/residents.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { User } from './users/users.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '12345678',
      database: 'practo-nestjs',
      entities: [Caregiver, Appointment, CareNote, Admin, Residents, User],
      synchronize: true,
    }),
    CaregiverModule, 
    AppointmentModule, 
    CarenoteModule, 
    ResidentsModule, 
    AdminModule, 
    AuthModule, 
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
