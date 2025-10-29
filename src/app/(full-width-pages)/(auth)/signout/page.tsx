'use client';

import {removeCookiesJWT} from '@/lib/helper/auth.helper';

import {useEffect} from 'react';
import {useRouter} from 'next/navigation';

const Signout = () => {
  const router = useRouter();

  useEffect(() => {
    removeCookiesJWT();
    router.push('/signin');
  }, [router]);

  return null;
};

export default Signout;
