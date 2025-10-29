import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

import {IUnit} from '@/lib/commons/interfaces';

import {Get, Post, Put, Delete} from './base.api';
import {
  ReqCreateUnitDTO,
  ReqGetUnitListDTO,
  ReqUpdateUnitDTO,
} from '@/lib/commons/dto/request/unit.dto';

const urlV1Unit = '/api/v1/dashboard/units';

export async function fetchApiunits(
  props: ReqGetUnitListDTO
): Promise<ResponseAPI<IUnit[]>> {
  try {
    return await Get<IUnit[]>(urlV1Unit, {...props});
  } catch (error: any) {
    console.log('error fetch from api units', error);
    throw new Error(error);
  }
}

export async function fetchApiUnitsDetail(
  unit_id: string
): Promise<ResponseAPI<IUnit>> {
  try {
    return await Get<IUnit>(`${urlV1Unit}/${unit_id}`);
  } catch (error: any) {
    console.log('error fetch api unitsdetail', error);
    throw new Error(error);
  }
}

export async function postApiUnits(
  data: ReqCreateUnitDTO
): Promise<ResponseAPI<IUnit>> {
  try {
    return await Post<IUnit>(urlV1Unit, data);
  } catch (error) {
    throw new Error('Failed to create units');
  }
}

export async function putApIUnit(
  data: Partial<ReqUpdateUnitDTO>
): Promise<ResponseAPI<IUnit>> {
  try {
    return await Put<Partial<IUnit>>(`${urlV1Unit}/${data.unit_id}`, data);
  } catch (error) {
    throw new Error('Failed to update units');
  }
}

export async function deleteApIUnit(
  unit_id: string
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<Object>(`${urlV1Unit}/${unit_id}`);
  } catch (error) {
    throw new Error('Failed to create office');
  }
}
