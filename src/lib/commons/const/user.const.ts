import {RoleEnum} from '../enums';

export const roleOptions = Object.values(RoleEnum).map(loc => {
  return {value: loc, label: loc};
});
