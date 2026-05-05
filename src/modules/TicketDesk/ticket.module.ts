import { Module } from '@nestjs/common';
import { TicketDeskController } from './ticket.controller';
import { TicketDeskService } from './ticket.service';

@Module({
  imports: [],
  controllers: [TicketDeskController],
  providers: [TicketDeskService],
})
export class TicketDeskModule {}
