import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateReportDto } from './dtos/report.dto';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('metrics')
  getMetrics(): { message: string; data: any } {
    return {
      message: 'Metrics retrieved successfully',
      data: {
        users: 100,
        reports: 100,
      },
    };
  }

  @Post('report')
  createReport(@Body() createReportDto: CreateReportDto): {
    message: string;
    data: CreateReportDto;
  } {
    console.log(createReportDto);
    return {
      message: 'Report created successfully',
      data: createReportDto,
    };
  }
}
