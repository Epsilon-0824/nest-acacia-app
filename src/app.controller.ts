import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getAPIHome(){
    return {message: 'Nest API is running version: ' + process.env.API_VERSION};
  }

  @Get('/hello')
  getHello(): string {
    return this.appService.getHello();
  }
}
