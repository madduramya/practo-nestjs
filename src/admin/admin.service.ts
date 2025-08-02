import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Admin } from './admin.entity';
import { CreateAdminDto } from './dto/create-admin.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AdminsService {
  constructor(
    @InjectRepository(Admin)
    private adminRepo: Repository<Admin>,
  ) {}

  async create(dto: CreateAdminDto) {
    const hash = await bcrypt.hash(dto.password, 10);
    const admin = this.adminRepo.create({ ...dto, password: hash });
    return this.adminRepo.save(admin);
  }

  findByEmail(email: string) {
    return this.adminRepo.findOneBy({ email });
  }
}
