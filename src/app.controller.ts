import { Body, ConflictException, Controller, Delete, Get, Param, Post, Put, Query, UseInterceptors } from '@nestjs/common';
import { UserService } from './app.service';
import type { User } from './app.model';
import { DelayInterceptor } from './delay-interceptor';

@UseInterceptors(DelayInterceptor)
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findUser(@Param() params: any): User | null {
    return this.userService.find(params.id);
  }

  // @Get('/check-username/:username')
  // checkUsername(@Param() params: any) {
  //   return this.userService.checkUsername(params.username);
  // }

  @Put(':id')
  updateUser(@Param() params: any, @Body() newUser: User): User | null {
    let notUnique = this.userService.checkUsername(newUser)?.taken;
    if (notUnique) {
      throw new ConflictException(`Name must be unique. ${newUser.name} is already taken`, {
        cause: new Error(),
        description: 'NAME_IS_NOT_UNIQUE',
      });
    }
    return this.userService.update(params.id, newUser);
  }

  @Delete(':id')
  removeUser(@Param() params: any): boolean {
    return this.userService.remove(params.id);
  }

  @Post()
  createUser(@Body() newUser: User) {
    let notUnique = this.userService.checkUsername(newUser)?.taken;
    if (notUnique) {
      throw new ConflictException(`Name must be unique. ${newUser.name} is already taken`, {
        cause: new Error(),
        description: 'NAME_IS_NOT_UNIQUE',
      });
    }
    return this.userService.create(newUser);
  }
}
