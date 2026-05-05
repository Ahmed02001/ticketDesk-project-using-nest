export enum Status {
  open,
  inProgress,
  closed,
}

export interface ticketDesk {
  id: number;
  title: string;
  description: string;
  status: Status;
  priority: string;
  reporter: string;
  assignee: string;
  createdAt: Date;
  updatedAt: Date;
}
