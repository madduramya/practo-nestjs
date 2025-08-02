import { Repository } from "typeorm";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Caregiver } from "./caregiver.entity";


@Injectable()
export class CaregiverService {
  constructor(
    @InjectRepository(Caregiver)
    private caregiverRepo: Repository<Caregiver>,
  ) {}

  create(data: Partial<Caregiver>) {
    const caregiver = this.caregiverRepo.create(data);
    return this.caregiverRepo.save(caregiver);
  }

  findAll() {
    return this.caregiverRepo.find();
  }

  findAvailable(city?: string) {
    return this.caregiverRepo.find({
      where: { isAvailable: true, ...(city && { city }) },
    });
  }
}
