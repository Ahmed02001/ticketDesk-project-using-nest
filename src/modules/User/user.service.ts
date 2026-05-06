import { Injectable } from '@nestjs/common';
import { userType } from 'src/common/schemas/userSchema.schema';

@Injectable()
export class UserService {
  users: userType[] = [];

  getUsers() {
    return this.users;
  }

  createUser(body: userType) {
    const user = this.users.find((user) => user.id === body.id);
    if (user) {
      return 'this user is exist ';
    }
    this.users.push(body);
    return 'created successfully';
  }
}
