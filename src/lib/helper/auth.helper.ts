'use server';

// import {cookies} from 'next/headers';
import {redirect} from 'next/navigation';

import {setCookie, getCookie, removeCookie} from './cookies.helper';
import jwt from 'jsonwebtoken';

export async function setCookieJWT(jwtData: string) {
  try {
    return await setCookie('jwt', jwtData);
  } catch (error) {
    console.log('err set cookies', error);
  }
}

export async function getCookiesJWT() {
  return await getCookie('jwt');
}

export async function protectRoute() {
  const jwtData = await getCookiesJWT();

  if (!jwtData) {
    redirect('/signin');
  }

  return true;
}

export async function removeCookiesJWT() {
  return await removeCookie('jwt');
}

export async function getAuthUser(token: string) {
  try {
    // if (!token) return null;
    console.log('jwt', process.env.JWT_KEY);

    return jwt.verify(token, process.env.JWT_KEY);
  } catch (error) {
    return null;
  }
}

export async function setCookieUserRole() {
  try {
    const token = await getCookiesJWT();
    console.log('token', token);

    console.log('yse', process.env.JWT_KEY);

    const userData = jwt.verify(token, process.env.JWT_KEY);

    return await setCookie('user_role', userData.user.role);
  } catch (error) {
    console.log('err set cookies', error);
    return null;
  }
}

export async function getCookieUserRole() {
  return await getCookie('user_role');
}
