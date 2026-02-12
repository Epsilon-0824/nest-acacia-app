import { Controller, Get, HttpCode, UseGuards, Version } from '@nestjs/common';
import { UtilsService } from 'src/shared/utils/utils.service';
import { GlobalHelpersService } from 'src/shared/global-helpers/global-helpers.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { JwtAdminGuard } from 'src/auth/jwt-admin.guard';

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

    @UseGuards(JwtAuthGuard)
    @Get('getdate')
    @HttpCode(200)
    getServerDate() {
        return this.utilsService.getServerDate();
    }

    @UseGuards(JwtAdminGuard)
    @Get('getthaidate')
    @HttpCode(200)
    getThaiDate() {
        return this.globalHelpersService.getThaiDate();
    }
}
