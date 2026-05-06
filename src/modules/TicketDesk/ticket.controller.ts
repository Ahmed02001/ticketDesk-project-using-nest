import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ValidationPipe,
} from '@nestjs/common';
import { TicketDeskService } from './ticket.service';
import { ticketDesk } from 'src/common/interfaces/ticket-desk ';
import { CreateTicketDTO } from './DTO/create-ticket.dto';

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

  @Post()
  addTicket(@Body(new ValidationPipe()) body: CreateTicketDTO) {
    return this.ticketService.addTicket(body);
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
