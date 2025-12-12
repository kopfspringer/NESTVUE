"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const forms_module_1 = require("./forms/forms.module");
const form_entity_1 = require("./forms/entities/form.entity");
const submission_entity_1 = require("./submissions/entities/submission.entity");
const submissions_module_1 = require("./submissions/submissions.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (cfg) => ({
                    type: 'mariadb',
                    host: cfg.get('DB_HOST'),
                    port: Number(cfg.get('DB_PORT')),
                    username: cfg.get('DB_USER'),
                    password: cfg.get('DB_PASS'),
                    database: cfg.get('DB_NAME'),
                    entities: [form_entity_1.Form, submission_entity_1.Submission],
                    synchronize: true,
                    charset: 'utf8mb4_unicode_ci',
                }),
            }),
            forms_module_1.FormsModule,
            submissions_module_1.SubmissionsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map