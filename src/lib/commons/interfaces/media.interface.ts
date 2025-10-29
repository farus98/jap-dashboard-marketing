// export interface IMedia {
//     image_id: string;
//     office_id: string;
//     unit_id: string;
//     url: string;
//     type: MediaTypeEnum;
//     created_at: Date;
//     updated_at: Date;
// }

import {MediaReferenceType, MediaTypeEnum} from '../enums/media.enum';

export interface IMedia {
  media_id: string;
  reference_id?: string | number;
  reference_type: MediaReferenceType;
  host: string;
  path: string;
  name: string;
  type: MediaTypeEnum;
  full_url: string;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
}
