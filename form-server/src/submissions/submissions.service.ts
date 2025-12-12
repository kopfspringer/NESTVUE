import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from './entities/submission.entity';
import { FormsService } from '../forms/forms.service';

@Injectable()
export class SubmissionsService {
  constructor(
    @InjectRepository(Submission) private repo: Repository<Submission>,
    private forms: FormsService,
  ) {}

  async create(formKey: string, data: any) {
    const form = await this.forms.findByKey(formKey);

    // Minimal: required validation aus schema
    const fields = (form.schema?.steps ?? []).flatMap((s: any) => s.fields ?? []);
    for (const f of fields) {
      if (f.required && (data?.[f.name] === undefined || data?.[f.name] === '' || data?.[f.name] === null)) {
        throw new BadRequestException(`Pflichtfeld fehlt: ${f.label ?? f.name}`);
      }
    }

    return this.repo.save(this.repo.create({ form, data }));
  }
}
