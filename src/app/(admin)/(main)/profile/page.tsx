'use client';

import React, {useEffect, useState} from 'react';

import UserAddressCard from '@/components/organisms/user-profile/UserAddressCard';
import UserInfoCard from '@/components/organisms/user-profile/UserInfoCard';
import UserMetaCard from '@/components/organisms/user-profile/UserMetaCard';

import {IUser} from '@/lib/commons/interfaces/user.interface';
import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';
import ComponentCard from '@/components/atoms/common/ComponentCard';

import {getProfile} from '@/api/user.api';
import {Spin} from 'antd';

const Profile = () => {
  const [error, setError] = useState('');

  const [user, setUser] = useState<IUser | null>();
  const [isLoading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchUser() {
      const resp: ResponseAPI<IUser> = await getProfile();
      console.log('resp', resp);

      if (!resp.error && resp.data) {
        setUser(resp.data);
      } else {
        setError(resp.error_data[0].message);
      }
      setLoading(false);
      console.log('set data');
    }
    fetchUser();
  }, []);

  return (
    <div>
      <div className="space-y-6">
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
            {error}
          </div>
        )}
        <Spin spinning={isLoading} tip="Loading..." size="large">
          <ComponentCard title="Profile">
            {/* <UserMetaCard user={user} /> */}
            {user && <UserInfoCard user={user} />}
            {/* <UserAddressCard /> */}
          </ComponentCard>
        </Spin>
      </div>
    </div>
  );
};

export default Profile;
