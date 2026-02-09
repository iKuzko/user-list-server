import { Injectable } from '@nestjs/common';
import { User } from './app.model';

@Injectable()
export class UserService {
  private items: Record<number, User> = {
    1: { id: 1, name: 'John Doe 1', primaryEmail: 'john.doe@mail.com', additionalEmails: ['user1@mail.com', 'jdoe1@mail.com'] },
    2: { id: 2, name: 'John Doe 2', primaryEmail: 'user2@mail.com', additionalEmails: [] },
    3: { id: 3, name: 'John Doe 3', primaryEmail: 'user3@mail.com', additionalEmails: [] },
    4: { id: 4, name: 'John Doe 4', primaryEmail: 'user4@mail.com', additionalEmails: [] },
    5: { id: 5, name: 'John Doe 5', primaryEmail: 'user5@mail.com', additionalEmails: [] },
    6: { id: 6, name: 'John Doe 6', primaryEmail: 'user6@mail.com', additionalEmails: [] },
  };
  private userId = 7;

  findAll(): User[] {
    return Object.values(this.items);
  }

  find(id: number): User | null {
    return this.items[id] ?? null;
  }

  create(user: User): User {
    let id = this.userId++;
    this.items[id] = { ...user, id };
    return this.items[id];
  }

  update(id: number, user: User): User {
    this.items[id] = user;
    return this.items[id];
  }

  remove(id: number): boolean {
    delete this.items[id];
    return true;
  }

  checkUsername({ name, id }: User): { taken: boolean } {
    let user = this.findAll().find(user => user.name === name);
    return {taken: !(!user || user.id === id)};
  }
}
