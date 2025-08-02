import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CareNote } from "./carenote.entity";

@Injectable()
export class CareNotesService {
  constructor(
    @InjectRepository(CareNote)
    private careNoteRepo: Repository<CareNote>,
  ) {}

  async addNote(data: {
    caregiverId: string;
    residentId: string;
    note: string;
  }) {
    const newNote = this.careNoteRepo.create({
      ...data,
      createdAt: new Date(),
    });
    return this.careNoteRepo.save(newNote);
  }

  findForResident(residentId: string) {
    return this.careNoteRepo.find({ where: { residentId } });
  }
}
