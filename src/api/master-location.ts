import {PaginationDTO} from '@/lib/commons/dto/request';
import {IMasterLocation, ResponseAPI} from '@/lib/commons/interfaces';

import {Get, Post, Put, Delete} from './base.api';
import {
  ReqCreateMasterLocationDTO,
  ReqUpdateMasterLocationDTO,
} from '@/lib/commons/dto/request/master-location.dto';

const urlV1MasterLocation = '/api/v1/dashboard/master-location';

export async function fetchApiMasterLocationList(
  props: PaginationDTO
): Promise<ResponseAPI<IMasterLocation[]>> {
  try {
    return await Get(urlV1MasterLocation, {...props});
  } catch (error: any) {
    console.log('error fetch master location list', error);
    throw new Error(error);
  }
}

export async function fetchApiMasterLocationDetail(
  id: number
): Promise<ResponseAPI<IMasterLocation>> {
  try {
    return await Get(`${urlV1MasterLocation}/${id}`);
  } catch (error: any) {
    console.log('error fetch master location detail', error);
    throw new Error(error);
  }
}

export async function postApiMasterLocation(
  data: ReqCreateMasterLocationDTO
): Promise<ResponseAPI<IMasterLocation>> {
  try {
    return await Post<IMasterLocation>(urlV1MasterLocation, data);
  } catch (error) {
    throw new Error('Failed to create master location');
  }
}

export async function putApiMasterLocation(
  data: ReqUpdateMasterLocationDTO
): Promise<ResponseAPI<IMasterLocation>> {
  try {
    return await Put<Partial<IMasterLocation>>(
      `${urlV1MasterLocation}/${data.id}`,
      data
    );
  } catch (error) {
    throw new Error('Failed to update master location');
  }
}

export async function deleteApiMasterLocation(
  id: number
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<any>(`${urlV1MasterLocation}/${id}`);
  } catch (error) {
    throw new Error('Failed to delete master location');
  }
}
