import {ReqGetArticleListDTO} from '@/lib/commons/dto/request/article.dto';
import {
  IArticleDetail,
  IArticleList,
  ResponseAPI,
} from '@/lib/commons/interfaces';

import {Get, Post, Put, Delete} from './base.api';

const urlV1Article = '/api/v1/dashboard/article';

export async function fetchApiArticleList(
  props: ReqGetArticleListDTO
): Promise<ResponseAPI<IArticleList[]>> {
  try {
    return await Get(urlV1Article, {...props});
  } catch (error: any) {
    console.log('error fetch article list', error);
    throw new Error(error);
  }
}

export async function fetchApiArticleDetail(
  article_id: string
): Promise<ResponseAPI<IArticleDetail>> {
  try {
    return await Get(`${urlV1Article}/${article_id}`);
  } catch (error: any) {
    console.log('error fetch article detail', error);
    throw new Error(error);
  }
}

export async function postApiArticle(
  data: IArticleDetail
): Promise<ResponseAPI<IArticleDetail>> {
  try {
    return await Post<IArticleDetail>(urlV1Article, data);
  } catch (error) {
    throw new Error('Failed to create article');
  }
}

export async function putApiArticle(
  data: Partial<IArticleDetail>
): Promise<ResponseAPI<IArticleDetail>> {
  try {
    return await Put<Partial<IArticleDetail>>(
      `${urlV1Article}/${data.article_id}`,
      data
    );
  } catch (error) {
    throw new Error('Failed to update article');
  }
}

export async function deleteApiArticle(
  article_id: string
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<any>(`${urlV1Article}/${article_id}`);
  } catch (error) {
    throw new Error('Failed to delete article');
  }
}
