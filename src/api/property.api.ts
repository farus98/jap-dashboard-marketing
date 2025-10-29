import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';
import {
  ReqCreatePropertyDTO,
  ReqPropertiesDTO,
  ReqUpdatePropertyDTO,
} from '@/lib/commons/dto/request/property.dto';
import {IProperty} from '@/lib/commons/interfaces';

import {
  Get,
  Post,
  Put,
  Delete,
  DownloadFile,
  DownloadFileNew,
} from './base.api';

const urlV1Property = '/api/v1/dashboard/properties';

export async function fetchApiProperties(
  props?: ReqPropertiesDTO
): Promise<ResponseAPI<IProperty[]>> {
  try {
    return await Get<IProperty[]>(urlV1Property, {...props});
  } catch (error: any) {
    console.log('error fetch from api properties', error);
    throw new Error(error);
  }
}

export async function fetchApiPropertyDetail(
  property_id: number
): Promise<ResponseAPI<IProperty>> {
  try {
    return await Get<IProperty>(`${urlV1Property}/${property_id}`);
  } catch (error: any) {
    console.log('error fetch api property detail', error);
    throw new Error(error);
  }
}

export async function fetchStaleDataOlderThanOneMonth(): Promise<
  ResponseAPI<string[]>
> {
  try {
    return await Get<string[]>(`${urlV1Property}/older-data/one-month`);
  } catch (error: any) {
    console.log('error fetch from api properties', error);
    throw new Error(error);
  }
}

export async function downloadPDFComparrison(
  location: string,
  property_id: number[]
): Promise<any> {
  try {
    return await DownloadFile<any>(
      `${urlV1Property}/pdf/comparisson/${location}`,
      {
        property_id,
      }
    );
  } catch (error: any) {
    console.log('error download pdf comparisson', error);
    throw new Error(error);
  }
}

export async function downloadPDFComparrisonNew(body: any): Promise<any> {
  try {
    return await DownloadFileNew<any>(`${urlV1Property}/pdf/comparison`, body);
  } catch (error: any) {
    console.log('error download pdf comparisson', error);
    throw new Error(error);
  }
}

export async function downloadPDFDetailProperty(slug: string): Promise<Buffer> {
  try {
    return await DownloadFile<Buffer>(`${urlV1Property}/pdf/detail/${slug}`);
  } catch (error: any) {
    console.log('error download pdf detail property', error);
    throw new Error(error);
  }
}

export async function downloadPDFDetailPropertyNew(body: any): Promise<Buffer> {
  try {
    return await DownloadFileNew<Buffer>(`${urlV1Property}/pdf/detail`, body);
  } catch (error: any) {
    console.log('error download pdf detail property', error);
    throw new Error(error);
  }
}

export async function postApiProperty(
  data: ReqCreatePropertyDTO
): Promise<ResponseAPI<IProperty>> {
  try {
    return await Post<IProperty>(urlV1Property, data);
  } catch (error) {
    throw new Error('Failed to create property');
  }
}

export async function putApiProperty(
  data: Partial<ReqUpdatePropertyDTO>
): Promise<ResponseAPI<IProperty>> {
  try {
    return await Put<Partial<IProperty>>(
      `${urlV1Property}/${data.property_id}`,
      data
    );
  } catch (error) {
    throw new Error('Failed to update property');
  }
}

export async function deleteApiProperty(
  property_id: number
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<Object>(`${urlV1Property}/${property_id}`);
  } catch (error) {
    throw new Error('Failed to create office');
  }
}
