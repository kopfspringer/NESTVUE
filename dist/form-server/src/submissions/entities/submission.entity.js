var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Form } from '../../forms/entities/form.entity';
let Submission = class Submission {
    id;
    form;
    data;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn('uuid'),
    __metadata("design:type", String)
], Submission.prototype, "id", void 0);
__decorate([
    ManyToOne(() => Form, { eager: true }),
    __metadata("design:type", Form)
], Submission.prototype, "form", void 0);
__decorate([
    Column({ type: 'json' }),
    __metadata("design:type", Object)
], Submission.prototype, "data", void 0);
__decorate([
    Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], Submission.prototype, "createdAt", void 0);
Submission = __decorate([
    Entity()
], Submission);
export { Submission };
//# sourceMappingURL=submission.entity.js.map