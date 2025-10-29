import {NextResponse, type NextRequest} from 'next/server';

export function middleware(request: NextRequest) {
  const jwt = request.cookies.get('jwt')?.value;
  const userRole = request.cookies.get('user_role')?.value;
  console.log('user role', userRole);

  const path = request.nextUrl.pathname;

  if (!jwt) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // Redirect root path ke login jika belum login
  if (path === '/' && !jwt) {
    return NextResponse.redirect(new URL('/signin', request.url));
  }

  // Jika mencoba akses halaman login tapi sudah login
  if (path.startsWith('/signin')) {
    if (jwt) {
      return NextResponse.redirect(new URL('/', request.url));
    }
    return NextResponse.next();
  }

  // Allow logout without redirect
  if (path === '/signout') {
    return NextResponse.next();
  }

  // proteksi role, jika bukan admin tidak boleh akses form
  if (path.startsWith('/form')) {
    if (userRole && userRole == 'bobo') {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL('/blank', request.url));
  }

  return NextResponse.next();
}

// import { NextRequest, NextResponse } from 'next/server';
// import { getCookiesJWT } from '@/lib/helper/auth.helper'; // Pastikan ini kompatibel dengan server

// export async function middleware(request: NextRequest) {
//   // Ambil token JWT dari cookie
//   const userAuth = await getCookiesJWT();

//   // Jika tidak ada token atau autentikasi gagal
//   if (!userAuth) {
//     return NextResponse.redirect(new URL('/signin', request.url));
//   }

//   // Lanjutkan ke halaman yang diminta jika autentikasi berhasil
//   return NextResponse.next();
// }

// // Konfigurasi untuk menentukan path yang dilindungi
// export const config = {
//   matcher: ['/protected/:path*'], // Sesuaikan dengan path yang ingin Anda lindungi
// };
