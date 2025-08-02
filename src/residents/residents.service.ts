import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Residents } from './residents.entity';
import { CreateResidentsDto } from './dto/create-residents.dto';

@Injectable()
export class ResidentsService {
  constructor(
    @InjectRepository(Residents)
    private residentRepo: Repository<Residents>,
  ) {}

  create(data: CreateResidentsDto) {
    const resident = this.residentRepo.create(data);
    return this.residentRepo.save(resident);
  }

  findAll() {
    return this.residentRepo.find();
  }

  findOne(id: string) {
    return this.residentRepo.findOneBy({ id });
  }
}
