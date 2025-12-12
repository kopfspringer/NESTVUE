import { Body, Controller, Post } from '@nestjs/common';
import { SubmissionsService } from './submissions.service';

@Controller('submissions')
export class SubmissionsController {
  constructor(private readonly submissions: SubmissionsService) {}

  @Post()
  create(@Body() body: { formKey: string; data: any }) {
    return this.submissions.create(body.formKey, body.data);
  }
}
