'use client';

import Link from 'next/link';
import React, {FormEvent, useState} from 'react';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import {signinForm} from '@/api/user.api';

import Checkbox from '@/components/templates/form/input/Checkbox';
import Input from '@/components/templates/form/input/InputField';
import Label from '@/components/templates/form/Label';
import Button from '@/components/atoms/ui/button/Button';
import {ChevronLeftIcon, EyeCloseIcon, EyeIcon} from '../../../../public/icons';

export default function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const login: any = await signinForm({email: username.trim(), password});

      if (!login.error && login.data) {
        window.location.href = '/';
      } else {
        setError(login?.error?.toString());
      }
    } catch (error) {
      setError('Tidak dapat terhubung ke server');
    }
  };

  return (
    // <Spin spinning={loading} tip="Loading..." size="large">

    <div className="flex flex-col flex-1 p-6 rounded-2xl sm:rounded-none sm:border-0 sm:p-8">
      {/* <Spin spinning={loading} size="large" /> */}
      {/* <div className="w-full max-w-md pt-10 mx-auto">
        <Link
          href="/properties/ampera"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon />
          Back to dashboard
        </Link>
      </div> */}

      <div className="flex flex-col justify-center flex-1 w-full max-w-md mx-auto">
        <div>
          <div className="mb-5 sm:mb-8">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Sign In
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign in!
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <form onSubmit={handleSubmit}>
              <div className="space-y-6">
                <div>
                  <Label>
                    Email<span className="text-error-500">*</span>{' '}
                  </Label>
                  <Input
                    placeholder="Masukkan Email"
                    onChange={e => {
                      setUsername(e.target.value);
                    }}
                  />
                </div>

                <div>
                  <Label>
                    Password <span className="text-error-500">*</span>{' '}
                  </Label>
                  <div className="relative">
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Masukkan Password"
                      defaultValue={password}
                      onChange={e => setPassword(e.target.value)}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2"
                    >
                      {showPassword ? (
                        <EyeIcon className="fill-gray-500 dark:fill-gray-400" />
                      ) : (
                        <EyeCloseIcon className="fill-gray-500 dark:fill-gray-400" />
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {/* <Checkbox checked={isChecked} onChange={setIsChecked} /> */}
                    <span className="block font-normal text-black text-theme-sm dark:text-gray-400">
                      Belum ada akun ? silahkan hubungin admin
                    </span>
                  </div>
                  {/* <Link
                    href="/reset-password"
                    className="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
                  >
                    Forgot password?
                  </Link> */}
                </div>

                <div>
                  <Button className="w-full" size="sm">
                    Sign in
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
