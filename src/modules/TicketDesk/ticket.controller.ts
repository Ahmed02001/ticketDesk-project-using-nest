import { Body, Controller, Delete, Get, Param, Patch } from '@nestjs/common';
import { TicketDeskService } from './ticket.service';
import { ticketDesk } from 'src/common/interfaces/ticket-desk ';

@Controller('/tickets')
export class TicketDeskController {
  constructor(private ticketService: TicketDeskService) {}

  @Get()
  getAllTickets(): ticketDesk[] {
    return this.ticketService.getAllTickts();
  }

  @Get('/:id')
  getTicketById(@Param('id') id) {
    return this.ticketService.getTicketById(id);
  }

  @Patch('/:id')
  updateTicket(@Param('id') id, @Body() body) {
    return this.ticketService.updateTicket(id, body);
  }

  @Delete('/:id')
  deleteTicket(@Param('id') id) {
    return this.ticketService.deleteTicket(id);
  }
}
