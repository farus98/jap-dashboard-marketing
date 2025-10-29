'use server';

import {NextResponse} from 'next/server';
import {Delete, Get, Post, Put} from './base.api';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';
import {IAuth} from '@/lib/commons/interfaces/auth.interface';
import {
  getCookiesJWT,
  setCookieJWT,
  setCookieUserRole,
} from '@/lib/helper/auth.helper';
import {IUser, IUserList} from '@/lib/commons/interfaces/user.interface';


import {ReqGetUser} from '@/lib/commons/dto/request';

const urlV1Auth = '/api/v1/auth';
const urlV1Admin = '/api/v1/admin';
export async function signinForm(data: IAuth): Promise<ResponseAPI<string>> {
  try {
    const signin = await Post<any>(`${urlV1Auth}/login`, data);

    if (!signin.error && signin.data) {
      await setCookieJWT(signin.data);
      await setCookieUserRole();
    }

    return signin;
  } catch (error) {
    console.log('err', error);

    throw new Error('Failed sign');
  }
}

export async function signUp(data: IAuth): Promise<ResponseAPI<IAuth>> {
  try {
    return await Post<IAuth>(`${urlV1Auth}/signup`, data);
  } catch (error) {
    console.log('err signup');

    throw new Error('Failed sign');
  }
}

export async function updateUser(data: IUser): Promise<ResponseAPI<IUser>> {
  try {
    return await Put<IUser>(`${urlV1Admin}/update`, data);
  } catch (error) {
    console.log('err', error);

    throw new Error('Failed sign');
  }
}

export async function changePassword(
  data: IAuth
): Promise<ResponseAPI<string>> {
  try {
    return await Post<any>(`${urlV1Auth}/change-password`, data);
  } catch (error) {
    throw new Error('Failed change password');
  }
}

export async function logout(request: Request) {
  const response = NextResponse.redirect(new URL('/signin', request.url));
  response.cookies.delete('jwt');
  return response;
}

export async function getProfile(): Promise<ResponseAPI<IUser>> {
  try {
    return await Get<IUser>(`${urlV1Admin}/user/profile`, {});
  } catch (error: any) {
    console.log('error fetch profile', error);
    throw new Error(error);
  }
}

export async function fetchUserList(
  props: ReqGetUser
): Promise<ResponseAPI<IUserList[]>> {
  try {
    return await Get<IUserList[]>(`${urlV1Admin}`, {...props});
  } catch (error: any) {
    console.log('error fetch user list', error);
    throw new Error(error);
  }
}

export async function fetchUser(username: string): Promise<ResponseAPI<IUser>> {
  try {
    return await Get<IUser>(`${urlV1Admin}/${username}`);
  } catch (error: any) {
    console.log('error fetch user', error);
    throw new Error(error);
  }
}

export async function deleteUser(
  username: string
): Promise<ResponseAPI<Object>> {
  try {
    return await Delete<any>(`${urlV1Admin}/${username}`);
  } catch (error) {
    throw new Error('Failed to delete unit');
  }
}
