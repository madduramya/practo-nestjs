import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";
import { Appointment } from "./appointment.entity";
import { Injectable } from "@nestjs/common";


@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepo: Repository<Appointment>,
  ) {}

  async book(dto: {
    residentId: string;
    caregiverId: string;
    appointmentTime: string;
  }) {
    const appointment = this.appointmentRepo.create({
      ...dto,
      appointmentTime: new Date(dto.appointmentTime), // convert string to Date
      status: 'pending',
    });

    return this.appointmentRepo.save(appointment);
  }

  findByCaregiver(caregiverId: string) {
    return this.appointmentRepo.find({ where: { caregiverId } });
  }

  findByResident(residentId: string) {
    return this.appointmentRepo.find({ where: { residentId } });
  }
}
