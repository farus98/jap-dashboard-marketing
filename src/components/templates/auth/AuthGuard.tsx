'use client';

import {useEffect} from 'react';
import {useRouter} from 'next/navigation';

import {getCookiesJWT} from '@/lib/helper/auth.helper';

const AuthGuard = () => {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const userAuth = await getCookiesJWT();

      // Jika belum login atau role tidak sesuai
      if (!userAuth) {
        router.push('/signin');
      }
    };

    checkAuth();
  }, [router]);

  return null;
};
export default AuthGuard;
