import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Form } from './entities/form.entity';

@Injectable()
export class FormsService {
  constructor(@InjectRepository(Form) private repo: Repository<Form>) {}

  findAll() {
    return this.repo.find();
  }

  async findByKey(key: string) {
    const form = await this.repo.findOne({ where: { key, isActive: true } });
    if (!form) throw new NotFoundException('Form not found');
    return form;
  }

  // für den Start: simples "upsert" zum Anlegen eines Formulars
  async upsertByKey(key: string, title: string, schema: any) {
    const existing = await this.repo.findOne({ where: { key } });
    if (existing) {
      existing.title = title;
      existing.schema = schema;
      existing.isActive = true;
      return this.repo.save(existing);
    }
    return this.repo.save(this.repo.create({ key, title, schema, isActive: true }));
  }
}
