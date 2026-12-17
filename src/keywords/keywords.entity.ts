import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

const SEVERITIES = ["low", "medium", "high"] as const;
type Severity = (typeof SEVERITIES)[number];

@Entity()
export class KeyWord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    unique: true,
    transformer: {
      to: (value: unknown) => (typeof value === "string" ? value.toLowerCase() : value),
      from: (value: string) => value,
    },
  })
  keyword: string;

  @Column({ type: "enum", enum: SEVERITIES })
  severity: Severity;

  @CreateDateColumn({ type: "timestamptz" })
  createdAt: Date;
}
