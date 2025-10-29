'use client';
import React, {useState} from 'react';
import {useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import ComponentCard from '../../../atoms/common/ComponentCard';
import Button from '../../../atoms/ui/button/Button';
import Form from '../Form';
import Input from '../input/InputField';
import Label from '../Label';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

import {signUp} from '@/api/user.api';
import {IAuth} from '@/lib/commons/interfaces/auth.interface';
import {EyeCloseIcon, EyeIcon} from '../../../../../public/icons';
import {ReqCreateUserDTO} from '@/lib/commons/dto/request/user.dto';
import {roleOptions} from '@/lib/commons/const/user.const';
import Select from '../Select';

export default function FormCreateUser() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  //list interface
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<string | any>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data: ReqCreateUserDTO = {
      username,
      email,
      password: password,
      role,
    };

    try {
      setLoading(true);
      const submitForm: ResponseAPI<IAuth> = await signUp(data);

      if (submitForm.error) {
        setLoading(false);
        setError('Submit Gagal ' + submitForm.error_data[0].message);
      } else {
        setLoading(false);
        router.push('/user');
      }
    } catch (error: any) {
      setLoading(false);
      setError('Tidak dapat terhubung ke server ');
    }
  };

  return (
    <Spin spinning={loading} tip="Loading..." size="large">
      <ComponentCard title="Create Article">
        <Form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* <Label className="mt-5 mb-2">Leasing Term</Label> */}
            {/* <div className="grid grid-cols-1 gap-6 sm:grid-cols-4"> */}
            <div>
              <Label className="mb-4">Username</Label>
              <Input
                type="text"
                placeholder="username"
                defaultValue={username}
                onChange={e => setUsername(e.target.value)}
              />
            </div>

            <div>
              <Label className="mb-4">email</Label>
              <Input
                type="email"
                placeholder="email"
                defaultValue={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label className="mb-4">Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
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

            <div>
              <Label className="mb-4">Role</Label>
              <Select
                options={roleOptions}
                placeholder="Select an option"
                onChange={e => setRole(e.valueOf())}
                className="dark:bg-dark-900"
              />
            </div>

            {/* </div> */}

            <div className="col-span-full mt-15">
              <Button className="w-full" size="sm">
                Submit
              </Button>
            </div>
          </div>
        </Form>
      </ComponentCard>
    </Spin>
  );
}
