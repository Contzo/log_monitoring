import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service.js';
import { UsersService } from './users.service.js';
import { User } from './user.entity.js';
import {
  BadRequestException,
  NotFoundException,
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
      find: (email: string): Promise<User[]> =>
        Promise.resolve(dbArray.filter((user) => user.email === email)),
      create: (email: string, password: string): Promise<User> => {
        const user = {
          id: Math.random() * 19567,
          email,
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
    const user = await authService.signUp('test@test.com', 'test');

    expect(user.password).not.toEqual('test'); // test to see if the password is hashed
    const [salt, hash] = user.password.split('.'); // split the password into the salt and hash
    expect(hash).toBeDefined(); // test to see if the hash is defined
    expect(salt).toBeDefined(); // test to see if the salt is defined
  });

  /*//////////////////////////////////////////////////////////////
          Test sign in flow
/////////////////////////////////////////////////// ///////////*/
  it('Throws error if email is already in use', async () => {
    // ── Setup ────────────────────────────────
    await authService.signUp('test@test.com', 'test'); // rgister a user

    // ── Act & Assert ─────────────────────────
    await expect(authService.signUp('test@test.com', 'test')).rejects.toThrow(
      BadRequestException,
    ); // should throw because the email is already in use
  });

  it('Throw if signin is called with an unused email', async () => {
    await expect(authService.signIn('test@test.com', 'test')).rejects.toThrow(
      NotFoundException,
    );
  });

  it('Throws error if password is incorrect', async () => {
    // ── Setup ────────────────────────────────
    await authService.signUp('test@test.com', 'test'); // rgister a user

    // ── Act & Assert ─────────────────────────
    await expect(authService.signIn('test@test.com', 'test2')).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it('Retruns the user if the password is correct', async () => {
    // ── Setup ────────────────────────────────
    const user = await authService.signUp('test@test.com', 'test'); // get a valid user and password

    // ── Act ─────────────────────────
    const signedInUser = await authService.signIn('test@test.com', 'test'); // call the signIn method with the correct credentials

    // ── Assert ───────────────────────────────
    expect(signedInUser).toEqual(user); // assert that the returned user is the same as the user we created
  });
});
