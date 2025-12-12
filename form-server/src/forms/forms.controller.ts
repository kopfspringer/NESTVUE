import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { FormsService } from './forms.service';

@Controller('forms')
export class FormsController {
  constructor(private readonly forms: FormsService) {}

  @Get()
  findAll() {
    return this.forms.findAll();
  }

  @Get('by-key/:key')
  findByKey(@Param('key') key: string) {
    return this.forms.findByKey(key);
  }

  // einfacher Seed-Endpoint (nur für DEV)
  @Post('seed')
  seed(@Body() body: { key: string; title: string; schema: any }) {
    return this.forms.upsertByKey(body.key, body.title, body.schema);
  }
}
