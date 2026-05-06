import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TicketDeskModule } from './modules/TicketDesk/ticket.module';
import { UserModule } from './modules/User/user.module';

@Module({
  imports: [ConfigModule.forRoot({}), TicketDeskModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
