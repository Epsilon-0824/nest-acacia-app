import { Controller, Get, HttpCode, Version } from '@nestjs/common';
import { UtilsService } from 'src/shared/utils/utils.service';
import { GlobalHelpersService } from 'src/shared/global-helpers/global-helpers.service';

@Controller({
    version: '1',
    path: 'customers',
})
export class CustomersController {

    constructor(
        private readonly utilsService: UtilsService, 
        private readonly globalHelpersService: GlobalHelpersService
    ) {}

    @Get('')
    @HttpCode(200)
    findAll() {
        return 'findAll Customers';
    }

    @Version('2')
    @Get('')
    @HttpCode(200)
    findAllV2() {
        return 'findAll V2 Customers';
    }

    @Get('getdate')
    @HttpCode(200)
    getServerDate() {
        return this.utilsService.getServerDate();
    }

    @Get('getthaidate')
    @HttpCode(200)
    getThaiDate() {
        return this.globalHelpersService.getThaiDate();
    }
}
