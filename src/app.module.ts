import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customers/customers.module';
import { GlobalHelperModule } from './shared/global-helpers/global-helper.module';
import { UtilsModule } from './shared/utils/utils.module';
import { CategoriesModule } from './categories/categories.module';
import { GlobalHelpersService } from './shared/global-helpers/global-helpers.service';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './shared/db/prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { EventsModule } from './events/events.module';
import { NotiModule } from './noti/noti.module';
import { ScheduleModule } from '@nestjs/schedule';

@Module({
  imports: [
    ConfigModule.forRoot(),
    ScheduleModule.forRoot(), 
    CustomersModule,
    GlobalHelperModule,
    UtilsModule,
    CategoriesModule,
    PrismaModule,
    AuthModule,
    EventsModule,
    NotiModule,
  ],
  controllers: [AppController],
  providers: [AppService, GlobalHelpersService],
})
export class AppModule {}
