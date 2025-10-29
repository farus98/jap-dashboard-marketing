import {RoleEnum} from '@/lib/commons/enums';
import {ReqGetDTO} from './global.dto';

export class ReqCreateUserDTO {
  username!: string;
  email!: string;
  password!: string;
  role!: RoleEnum;
}

export class ReqGetUser extends ReqGetDTO {
  role?: RoleEnum | string;
}
