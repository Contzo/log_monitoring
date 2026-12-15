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

  @Column() // column decorator
  email: string;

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
