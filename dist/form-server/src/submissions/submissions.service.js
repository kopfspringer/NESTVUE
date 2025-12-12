var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from './entities/submission.entity';
import { FormsService } from '../forms/forms.service';
let SubmissionsService = class SubmissionsService {
    repo;
    forms;
    constructor(repo, forms) {
        this.repo = repo;
        this.forms = forms;
    }
    async create(formKey, data) {
        const form = await this.forms.findByKey(formKey);
        const fields = (form.schema?.steps ?? []).flatMap((s) => s.fields ?? []);
        for (const f of fields) {
            if (f.required && (data?.[f.name] === undefined || data?.[f.name] === '' || data?.[f.name] === null)) {
                throw new BadRequestException(`Pflichtfeld fehlt: ${f.label ?? f.name}`);
            }
        }
        return this.repo.save(this.repo.create({ form, data }));
    }
};
SubmissionsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Submission)),
    __metadata("design:paramtypes", [Repository,
        FormsService])
], SubmissionsService);
export { SubmissionsService };
//# sourceMappingURL=submissions.service.js.map