import { Body, Controller, Post, Get } from '@nestjs/common';
import {
  userSchema,
  type userType,
} from 'src/common/schemas/userSchema.schema';
import { UserService } from './user.service';
import { GeneralSchemaPipe } from 'src/pipes/user.pipe';

@Controller()
export class UserController {
  constructor(private userService: UserService) {}

  @Get('users')
  getUsers() {
    return this.userService.getUsers();
  }
  @Post('adduser')
  createUser(@Body(new GeneralSchemaPipe(userSchema)) body: userType) {
    return this.userService.createUser(body);
  }
}
