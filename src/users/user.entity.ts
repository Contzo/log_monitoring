import {
  AfterInsert,
  BeforeRemove,
  AfterUpdate,
  Entity,
  Column,
  PrimaryGeneratedColumn,
} from "typeorm";

@Entity() // entity decorator
export class User {
  @PrimaryGeneratedColumn() // primary key decorator
  id: number;

  // Stored and searched in lower case, so "Alice" and "alice" are the same user.
  // TypeORM applies the transformer to saved values and to `where` conditions.
  @Column({
    unique: true,
    transformer: {
      to: (value: unknown) => (typeof value === "string" ? value.toLowerCase() : value),
      from: (value: string) => value,
    },
  })
  username: string;

  @Column()
  password: string;

  @Column({ default: false })
  admin: boolean;

  // After insert hook
  @AfterInsert()
  logInsert() {
    console.log(`Inserted user with id ${this.id}`);
  }

  // After remove hook
  @BeforeRemove()
  logRemove() {
    console.log(`Removed user with id ${this.id}`);
  }

  // After update hook
  @AfterUpdate()
  logUpdate() {
    console.log(`Updated user with id ${this.id}`);
  }
}
