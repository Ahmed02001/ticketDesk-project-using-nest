import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TicketDeskModule } from './modules/TicketDesk/ticket.module';

@Module({
  imports: [ConfigModule.forRoot({}), TicketDeskModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
