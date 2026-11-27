import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import User from "../User";
import { Role } from "./Role";

type UserEntity = InstanceType<typeof User>;
type RoleEntity = InstanceType<typeof Role>;

@Entity("user_roles")
export class UserRole {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "userId" })
  user!: UserEntity;

  @ManyToOne(() => Role)
  @JoinColumn({ name: "roleId" })
  role!: Role;
}