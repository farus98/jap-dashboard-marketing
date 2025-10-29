import {IMasterLocation} from '../../interfaces';

export class ReqCreateMasterLocationDTO implements Partial<IMasterLocation> {
  location_name!: string;
  position!: number | undefined;
  url_image?: string | undefined = '';
  activate_homepage!: boolean;
}

export class ReqUpdateMasterLocationDTO extends ReqCreateMasterLocationDTO {
  id!: number;
}
