import {ReqGetArticleListDTO} from '@/lib/commons/dto/request/article.dto';
import {IFeedback, ResponseAPI} from '@/lib/commons/interfaces';

import {Get, Post, Put, Delete} from './base.api';
import {
  ReqCreateFeedbackDTO,
  ReqUpdateFeedbackDTO,
} from '@/lib/commons/dto/request/feedback.dto';

const urlV1Feedback = '/api/v1/dashboard/feedback';

export async function fetchApiFeedbackList(
  props: ReqGetArticleListDTO
): Promise<ResponseAPI<IFeedback[]>> {
  try {
    return await Get(urlV1Feedback, {...props});
  } catch (error: any) {
    console.log('error fetch article list', error);
    throw new Error(error);
  }
}

export async function fetchApiFeedbackDetail(
  feedback_id: number
): Promise<ResponseAPI<IFeedback>> {
  try {
    return await Get(`${urlV1Feedback}/${feedback_id}`);
  } catch (error: any) {
    console.log('error fetch article detail', error);
    throw new Error(error);
  }
}

export async function postApiFeedback(
  data: ReqCreateFeedbackDTO
): Promise<ResponseAPI<IFeedback>> {
  try {
    return await Post<IFeedback>(urlV1Feedback, data);
  } catch (error) {
    throw new Error('Failed to create article');
  }
}

export async function putApiFeedback(
  data: ReqUpdateFeedbackDTO
): Promise<ResponseAPI<IFeedback>> {
  try {
    return await Put<Partial<IFeedback>>(
      `${urlV1Feedback}/${data.feedback_id}`,
      data
    );
  } catch (error) {
    throw new Error('Failed to update article');
  }
}

export async function deleteApiFeedback(
  feedback_id: number
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<any>(`${urlV1Feedback}/${feedback_id}`);
  } catch (error) {
    throw new Error('Failed to delete article');
  }
}
