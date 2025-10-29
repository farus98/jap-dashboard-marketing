import {LocationEnum, PropertyStatusEnum, PropertyTypeEnum} from '../../enums';

export class PaginationDTO {
  page: number = 1;
  limit: number = 10;
}

export class ReqGetDTO extends PaginationDTO {
  filter?: string;
  sort?: string;
  order?: string;
}
