import {StatusPublishEnum} from '../enums';

export interface IFeedback {
  feedback_id: number;
  profile_image: string;
  profile_name: string;
  comment: string;
  status_publish: StatusPublishEnum | string;
  created_at: string;
  upstringd_at: string;
  deleted_at: string;
  created_by: string;
  upstringd_by: string;
  deleted_by: string;
}
