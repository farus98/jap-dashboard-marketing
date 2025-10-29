import {LocationEnum} from '../enums';

export const menuProperty = Object.values(LocationEnum).map(loc => {
  return {
    name: loc,
    path: '/properties/' + loc.replace(/\s/g, '-').toLowerCase(),
  };
});
