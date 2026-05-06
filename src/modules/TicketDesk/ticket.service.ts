import { Body, Injectable } from '@nestjs/common';
import { Status, ticketDesk } from 'src/common/interfaces/ticket-desk ';
import { CreateTicketDTO } from './DTO/create-ticket.dto';

@Injectable()
export class TicketDeskService {
  private tickets: ticketDesk[] = [
    {
      id: 1,
      title: 'Login page crashes on mobile',
      description:
        'Users report the login page freezes and crashes when accessed on iOS Safari.',
      status: Status.open,
      priority: 'high',
      reporter: 'alice.johnson',
      assignee: 'bob.smith',
      createdAt: new Date('2024-03-01T08:00:00'),
      updatedAt: new Date('2024-03-01T08:00:00'),
    },
    {
      id: 2,
      title: 'Export to CSV not working',
      description:
        'The export button generates an empty CSV file regardless of the data selected.',
      status: Status.inProgress,
      priority: 'medium',
      reporter: 'carol.white',
      assignee: 'dan.brown',
      createdAt: new Date('2024-03-02T09:15:00'),
      updatedAt: new Date('2024-03-04T11:30:00'),
    },
    {
      id: 3,
      title: 'Update privacy policy page',
      description:
        'Legal requires the privacy policy to be updated to reflect new GDPR changes.',
      status: Status.closed,
      priority: 'low',
      reporter: 'eve.davis',
      assignee: 'frank.miller',
      createdAt: new Date('2024-02-20T10:00:00'),
      updatedAt: new Date('2024-02-28T16:45:00'),
    },
    {
      id: 4,
      title: 'Dashboard widgets not loading',
      description:
        'After the last deployment, dashboard widgets show a blank state for all users.',
      status: Status.open,
      priority: 'critical',
      reporter: 'grace.lee',
      assignee: 'henry.wilson',
      createdAt: new Date('2024-03-05T07:30:00'),
      updatedAt: new Date('2024-03-05T07:30:00'),
    },
    {
      id: 5,
      title: 'Add dark mode support',
      description:
        'Implement a dark mode toggle in user settings as per the new design spec.',
      status: Status.inProgress,
      priority: 'medium',
      reporter: 'irene.clark',
      assignee: 'jack.taylor',
      createdAt: new Date('2024-02-15T13:00:00'),
      updatedAt: new Date('2024-03-03T09:20:00'),
    },
    {
      id: 6,
      title: 'Email notifications delayed',
      description:
        'Transactional emails are being delivered 30–60 minutes late due to queue issues.',
      status: Status.inProgress,
      priority: 'high',
      reporter: 'karen.martin',
      assignee: 'liam.anderson',
      createdAt: new Date('2024-03-03T14:00:00'),
      updatedAt: new Date('2024-03-05T10:10:00'),
    },
    {
      id: 7,
      title: 'Broken link in footer',
      description:
        "The 'Terms of Service' link in the footer leads to a 404 page.",
      status: Status.closed,
      priority: 'low',
      reporter: 'mike.thomas',
      assignee: 'nina.jackson',
      createdAt: new Date('2024-02-25T11:00:00'),
      updatedAt: new Date('2024-02-26T15:00:00'),
    },
    {
      id: 8,
      title: 'Performance degradation on search',
      description:
        'Search queries on large datasets take over 10 seconds, up from under 1 second.',
      status: Status.open,
      priority: 'critical',
      reporter: 'olivia.harris',
      assignee: 'peter.robinson',
      createdAt: new Date('2024-03-04T08:45:00'),
      updatedAt: new Date('2024-03-04T08:45:00'),
    },
    {
      id: 9,
      title: 'User avatar upload fails silently',
      description:
        'Uploading a profile picture appears to succeed but the image is never saved.',
      status: Status.open,
      priority: 'medium',
      reporter: 'quinn.walker',
      assignee: 'rachel.young',
      createdAt: new Date('2024-03-05T12:00:00'),
      updatedAt: new Date('2024-03-05T12:00:00'),
    },
    {
      id: 10,
      title: 'Integrate Stripe for payments',
      description:
        'Set up Stripe payment gateway to support subscription billing for Pro users.',
      status: Status.inProgress,
      priority: 'high',
      reporter: 'sam.hall',
      assignee: 'tina.allen',
      createdAt: new Date('2024-02-10T09:00:00'),
      updatedAt: new Date('2024-03-01T17:00:00'),
    },
  ];

  ticketsContainer: CreateTicketDTO[] = [];

  getAllTickts(): ticketDesk[] {
    return this.tickets;
  }

  getTicketById(Id: number): ticketDesk | string {
    const ticket: ticketDesk | undefined = this.tickets.find(
      (ticket) => ticket.id == Number(Id),
    );
    if (!ticket) {
      return `Not Found Ticket Include this Id= ${Id}`;
    }

    return ticket;
  }

  addTicket(body: CreateTicketDTO) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    this.ticketsContainer.push(body);
    return 'ticket added successfully ';
  }

  updateTicket(Id: number, body: Partial<ticketDesk>): ticketDesk | string {
    const index = this.tickets.findIndex((ticket) => ticket.id == Number(Id));
    if (index === -1) {
      return `Not Found Ticket Include this Id= ${Id}`;
    }

    const updatedTicket: ticketDesk = {
      ...this.tickets[index],
      ...body,
      id: this.tickets[index].id,
      createdAt: this.tickets[index].createdAt,
    };

    this.tickets[index] = updatedTicket;
    return updatedTicket;
  }

  deleteTicket(Id: number): string {
    const ticket: ticketDesk | undefined = this.tickets.find(
      (ticket) => ticket.id == Number(Id),
    );
    if (!ticket) {
      return `Not Found Ticket Include this Id= ${Id}`;
    }

    this.tickets = this.tickets.filter((ticket) => ticket.id !== Number(Id));
    return 'Deleted Successfully';
  }
}
