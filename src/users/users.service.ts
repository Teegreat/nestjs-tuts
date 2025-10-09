import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  // Business logic for user management would go here
  private users = [
    { id: 1, name: 'Alice Smith', email: 'alice@example.com', role: 'INTERN' },
    { id: 2, name: 'Bob Johnson', email: 'bob@example.com', role: 'ADMIN' },
    {
      id: 3,
      name: 'Charlie Lee',
      email: 'charlie@example.com',
      role: 'ENGINEER',
    },
    { id: 4, name: 'Diana King', email: 'diana@example.com', role: 'INTERN' },
    {
      id: 5,
      name: 'Ethan Brown',
      email: 'ethan@example.com',
      role: 'ENGINEER',
    },
  ];

  //   MEthods GET /users or GET /users?role=value
  findAll(role?: 'INTERN' | 'ENGINEER' | 'ADMIN') {
    if (role) {
      return this.users.filter((user) => user.role === role);
    }
    return this.users;
  }

  //   GET /users/:id
  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);
    return user;
  }

  // POST /users
  create(user: {
    name: string;
    email: string;
    role: 'INTERN' | 'ENGINEER' | 'ADMIN';
  }) {
    const usersByHighestId = [...this.users].sort((a, b) => b.id - a.id);
    const newUser = { id: usersByHighestId[0].id + 1, ...user };
    this.users.push(newUser);
    return newUser;
  }

  // PATCH /users/:id
  update(
    id: number,
    updatedUser: {
      name?: string;
      email?: string;
      role?: 'INTERN' | 'ENGINEER' | 'ADMIN';
    },
  ) {
    this.users = this.users.map((user) => {
      if (user.id === id) {
        return { ...user, ...updatedUser };
      }
      return user;
    });
    return this.findOne(id);
  }

  // DELETE /users/:id
  delete(id: number) {
    const removedUser = this.findOne(id);
    this.users = this.users.filter((user) => user.id !== id);
    return removedUser;
  }
}
