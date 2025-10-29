'use server';

import axios, {AxiosRequestConfig} from 'axios';
import {getCookiesJWT} from '@/lib/helper/auth.helper';
import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const initialConfigHttp: AxiosRequestConfig = {
  headers: {
    'api-key': API_KEY,
  },
  baseURL: BASE_URL,
  timeout: 40000,
  validateStatus(status) {
    return status >= 200 && status < 500; // default response
  },
};

let configHttp: any = {...initialConfigHttp};

function resetConfig() {
  configHttp = {...initialConfigHttp};
}

export async function Get<T>(
  path: string,
  query: any = undefined
): Promise<ResponseAPI<T>> {
  Object.assign(configHttp, {
    url: path, // this is endpoint not base url
    method: 'GET',
  });

  if (query) {
    Object.assign(configHttp, {
      params: query,
    });
  }

  return await httpRequestSend<T>();
}

export async function DownloadFile<T>(
  path: string,
  query: any = undefined
): Promise<T> {
  Object.assign(configHttp, {
    url: path, // this is endpoint not base url
    method: 'GET',
    responseType: 'arraybuffer',
  });

  if (query) {
    Object.assign(configHttp, {
      params: query,
    });
  }

  return await httpRequestDownload<T>();
}

export async function DownloadFileNew<T>(path: string, body: any): Promise<T> {
  console.log('body', body);

  Object.assign(configHttp, {
    url: path, // this is endpoint not base url
    method: 'POST',
    data: body,
    responseType: 'arraybuffer',
  });

  return await httpRequestDownload<T>();
}

export async function Post<T>(
  path: string,
  body: any
): Promise<ResponseAPI<T>> {
  Object.assign(configHttp, {
    url: path, // this is endpoint not base url
    data: body,
    method: 'POST',
  });
  console.log('host post', path);

  console.log('post media', body);

  return await httpRequestSend<T>();
}

export async function Put<T>(path: string, body: any): Promise<any> {
  Object.assign(configHttp, {
    url: path, // this is endpoint not base url
    data: body,
    method: 'PUT',
  });

  console.log('options PUT', configHttp);

  return await httpRequestSend<T>();
}

export async function Delete<T>(path: string): Promise<any> {
  Object.assign(configHttp, {
    url: path, // this is endpoint not base url
    method: 'DELETE',
  });

  // if (authorization) {
  //   Object.assign(configHttp.headers, {Authorization: authorization});
  // }
  console.log('options DELETE', configHttp);

  return await httpRequestSend<T>();
}

async function httpRequestSend<T>(): Promise<ResponseAPI<T>> {
  try {
    const auth: any = await getCookiesJWT();

    Object.assign(configHttp.headers, {Authorization: auth});

    const requestData = await axios.request(configHttp);

    resetConfig();

    return requestData.data;
  } catch (error: any) {
    console.error('error axios req', error);
    throw new Error('Failed Request');
  }
}

async function httpRequestDownload<T>(): Promise<T> {
  try {
    const auth: any = await getCookiesJWT();

    Object.assign(configHttp.headers, {Authorization: auth});
    console.log('options', configHttp);

    const requestData = await axios.request(configHttp);

    resetConfig();

    return requestData.data;
  } catch (error: any) {
    console.error('error axios req', error.message);
    throw new Error(error);
  }
}
