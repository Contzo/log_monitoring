import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { UsersService } from './users.service.js';
import { User } from './user.entity.js';
import {
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common';

describe('AuthService', () => {
  let authService: AuthService;
  let fakeUserService: Partial<UsersService>;

  /*//////////////////////////////////////////////////////////////
                             Setup
//////////////////////////////////////////////////////////////*/
  beforeEach(async () => {
    const dbArray: User[] = [];
    fakeUserService = {
      find: (username: string): Promise<User[]> =>
        Promise.resolve(dbArray.filter((user) => user.username === username)),
      create: (username: string, password: string): Promise<User> => {
        const user = {
          id: Math.random() * 19567,
          username,
          password,
        } as User;
        dbArray.push(user);
        return Promise.resolve(user);
      },
    };
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: UsersService,
          useValue: fakeUserService,
        },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  /*//////////////////////////////////////////////////////////////
    Test AuthService can be instantiated by the DI container
//////////////////////////////////////////////////////////////*/
  it('Can create an instance of auth service', async () => {
    expect(authService).toBeDefined(); // test to see if the service is defined
  });

  /*//////////////////////////////////////////////////////////////
       Create a new user with a salted and hashed password
 //////////////////////////////////////////////////////////////*/
  it('Creates a new user with a salted and hashed password', async () => {
    const user = await authService.signUp('testuser', 'test');

    expect(user.password).not.toEqual('test'); // test to see if the password is hashed
    const [salt, hash] = user.password.split('.'); // split the password into the salt and hash
    expect(hash).toBeDefined(); // test to see if the hash is defined
    expect(salt).toBeDefined(); // test to see if the salt is defined
  });

  /*//////////////////////////////////////////////////////////////
          Test sign in flow
/////////////////////////////////////////////////// ///////////*/
  it('Throws error if username is already in use', async () => {
    // ── Setup ────────────────────────────────
    await authService.signUp('testuser', 'test'); // rgister a user

    // ── Act & Assert ─────────────────────────
    await expect(authService.signUp('testuser', 'test')).rejects.toThrow(
      BadRequestException,
    ); // should throw because the username is already in use
  });

  it('Throw if signin is called with an unused username', async () => {
    await expect(authService.signIn('testuser', 'test')).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('Throws error if password is incorrect', async () => {
    // ── Setup ────────────────────────────────
    await authService.signUp('testuser', 'test'); // rgister a user

    // ── Act & Assert ─────────────────────────
    await expect(authService.signIn('testuser', 'test2')).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('Retruns the user if the password is correct', async () => {
    // ── Setup ────────────────────────────────
    const user = await authService.signUp('testuser', 'test'); // get a valid user and password

    // ── Act ─────────────────────────
    const signedInUser = await authService.signIn('testuser', 'test'); // call the signIn method with the correct credentials

    // ── Assert ───────────────────────────────
    expect(signedInUser).toEqual(user); // assert that the returned user is the same as the user we created
  });
});
