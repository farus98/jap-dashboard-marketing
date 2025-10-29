import SignInForm from '@/components/templates/auth/SignIn';
import GridShape from '@/components/atoms/common/GridShape';
import {Metadata} from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Dashboard JAP',
  description: '',
};

export default function SignIn() {
  return (
    <div className="relative flex w-full h-screen px-4 py-6 overflow-hidden bg-white z-1 dark:bg-gray-900 sm:p-0">
      <SignInForm />
      <div className="relative items-center justify-center flex-1 hidden p-8 z-1 bg-white dark:bg-white/5 lg:flex">
        {/* <!-- ===== Common Grid Shape Start ===== --> */}
        <GridShape />
        <div className="flex flex-col items-center max-w-xs">
          {/* <Link href="/" className="block mb-4"> */}
          <Image
            width={231}
            height={200}
            src="/images/logo/logo.png"
            alt="Logo"
          />
          {/* </Link> */}
          {/* <p className="text-center text-gray-400 dark:text-white/60">
            Free and Open-Source Tailwind CSS Admin Dashboard Template
          </p> */}
        </div>
      </div>
    </div>
  );
}
