import {IFeedback} from '@/lib/commons/interfaces';
import {StatusPublishEnum} from '../../enums';
import {ReqGetDTO} from './global.dto';

export class ReqCreateFeedbackDTO implements Partial<IFeedback> {
  profile_image?: string;
  profile_name!: string;
  comment!: string;
  status_publish!: StatusPublishEnum | string;
}

export class ReqUpdateFeedbackDTO extends ReqCreateFeedbackDTO {
  feedback_id!: number;
}

export class ReqGetListFeedback extends ReqGetDTO {
  status_publish?: StatusPublishEnum;
}
