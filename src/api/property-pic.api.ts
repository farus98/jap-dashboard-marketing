import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

import {Get, Post, Put, Delete} from './base.api';

const urlV1 = '/api/v1/dashboard/properties/prop/pic';
// /dashboard/properties/prop/pic
export async function fetchApiPropertyPic(
  props: any
): Promise<ResponseAPI<any[]>> {
  try {
    return await Get<any[]>(urlV1, {...props});
  } catch (error: any) {
    console.log('error fetch from api pic property', error);
    throw new Error(error);
  }
}

export async function postApiPropertyPic(data: any): Promise<ResponseAPI<any>> {
  try {
    return await Post<any>(urlV1, data);
  } catch (error) {
    throw new Error('Failed to create pic property');
  }
}

export async function putApiPropertyPic(
  data: Partial<any>
): Promise<ResponseAPI<any>> {
  try {
    return await Put<Partial<any>>(`${urlV1}/${data.pic_id}`, data);
  } catch (error) {
    throw new Error('Failed to update pic property');
  }
}

export async function deleteApiPropertyPic(
  unit_id: string
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<Object>(`${urlV1}/${unit_id}`);
  } catch (error) {
    throw new Error('Failed to create pic property');
  }
}
