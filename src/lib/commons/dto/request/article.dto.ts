import {StatusPublishEnum} from '@/lib/commons/enums';
import {IArticleDetail} from '@/lib/commons/interfaces';
import {PaginationDTO} from './global.dto';

export class ReqGetArticleListDTO extends PaginationDTO {
  search_keyword?: string;
  status_publish?: StatusPublishEnum | string;
}

export class ReqCreateArticleDTO implements Partial<IArticleDetail> {
  title!: string;
  content!: string;
  thumbnail: string = '';
  status_publish: StatusPublishEnum = StatusPublishEnum.DRAFT;
}

export class ReqUpdateArticleDTO extends ReqCreateArticleDTO {
  article_id!: number;
}
