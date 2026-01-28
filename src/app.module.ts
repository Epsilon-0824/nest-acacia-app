import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customers/customers.module';
import { GlobalHelperModule } from './shared/global-helpers/global-helper.module';
import { UtilsModule } from './shared/utils/utils.module';
import { CategoriesModule } from './categories/categories.module';
import { GlobalHelpersService } from './shared/global-helpers/global-helpers.service';

@Module({
  imports: [CustomersModule, GlobalHelperModule, UtilsModule, CategoriesModule],
  controllers: [AppController],
  providers: [AppService, GlobalHelpersService],
})
export class AppModule {}
