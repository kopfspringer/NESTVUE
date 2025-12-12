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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Form } from './entities/form.entity';
let FormsService = class FormsService {
    repo;
    constructor(repo) {
        this.repo = repo;
    }
    findAll() {
        return this.repo.find();
    }
    async findByKey(key) {
        const form = await this.repo.findOne({ where: { key, isActive: true } });
        if (!form)
            throw new NotFoundException('Form not found');
        return form;
    }
    async upsertByKey(key, title, schema) {
        const existing = await this.repo.findOne({ where: { key } });
        if (existing) {
            existing.title = title;
            existing.schema = schema;
            existing.isActive = true;
            return this.repo.save(existing);
        }
        return this.repo.save(this.repo.create({ key, title, schema, isActive: true }));
    }
};
FormsService = __decorate([
    Injectable(),
    __param(0, InjectRepository(Form)),
    __metadata("design:paramtypes", [Repository])
], FormsService);
export { FormsService };
//# sourceMappingURL=forms.service.js.map