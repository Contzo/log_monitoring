import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { AuthService } from './auth.service.js';
import { User } from './user.entity.js';

describe('UsersController', () => {
  let controller: UsersController;
  let fakeUsersService: Partial<UsersService>;
  let fakeAuthService: Partial<AuthService>;
  let usersArray: User[];
  let module: TestingModule;

  beforeEach(async () => {
    usersArray = [];
    fakeUsersService = {
      create: (username: string, password: string): Promise<User> => {
        const user = {
          id: Math.trunc(Math.random() * 19567),
          username,
          password,
        } as User;
        usersArray.push(user);
        return Promise.resolve(user);
      },
      findOne: (id: number): Promise<User | null> => {
        console.log(`This is the id: ${id}`);
        return Promise.resolve(
          usersArray.find((user) => user.id === id) ?? null,
        );
      },
      find: (username: string): Promise<User[]> =>
        Promise.resolve(usersArray.filter((user) => user.username === username)),
      remove: (id: number) => {
        const user = usersArray.find((user) => user.id === id);
        if (user) {
          usersArray = usersArray.filter((user) => user.id !== id);
        }
        return Promise.resolve();
      },
      update: (id: number, attrs: Partial<User>): Promise<User> => {
        const user = usersArray.find((user) => user.id === id);
        if (!user) {
          throw new Error('User not found');
        }
        Object.assign(user, attrs);
        return Promise.resolve(user);
      },
    };
    fakeAuthService = {
      // signUp: () => {},
      async signIn(username: string): Promise<User> {
        const userService = module.get<UsersService>(UsersService);
        const [user] = await userService.find(username);
        if (!user) {
          throw new Error('User not found');
        }

        return Promise.resolve(user);
      },
    };
    module = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: fakeUsersService,
        },
        {
          provide: AuthService,
          useValue: fakeAuthService,
        },
      ],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAllUsers returns a list of users with the given username', async () => {
    const typedfakeUsersService = module.get<UsersService>(UsersService);
    await typedfakeUsersService.create('testuser', 'test');

    const users = await controller.findAllUsers({ username: 'testuser' });
    expect(users).toEqual(usersArray);
  });

  it('findUserById returns a user with the given id', async () => {
    const typedfakeUsersService = module.get<UsersService>(UsersService);
    const { id } = await typedfakeUsersService.create('testuser', 'test');

    const user = await controller.findOne(id);
    expect(user).toEqual(usersArray[0]);
  });

  it('Signs in with valid user', async () => {
    // ── Setup ────────────────────────────────
    const typedfakeUsersService = module.get<UsersService>(UsersService);
    await typedfakeUsersService.create('testuser', 'test');
    const session = { userId: null }; // empty session

    // ── Act  ─────────────────────────────────
    const user = await controller.login(
      { username: 'testuser', password: 'test' },
      session,
    );

    // ── Assert ───────────────────────────────
    expect(user.id).toEqual(session.userId);
  });
});
