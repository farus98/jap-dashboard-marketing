'use client';
import React, {useEffect, useState} from 'react';
import {useParams, useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import {getCookieUserRole} from '@/lib/helper';
import FormUpdateMasterLocation from '@/components/templates/form/master-location/FormUpdateMasterLocation';

export default function PageUpdateMasterLocation() {
  const params = useParams();
  const {id} = params; // Menangkap id dari URL

  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    getCookieUserRole()
      .then(res => {
        if (!res || res !== 'admin') {
          router.push('/blank');
        }
        setLoading(false);
      })
      .catch(err => router.push('not-found'));
  }, [router]);
  return (
    <div>
      <Spin spinning={loading} tip="Loading..." size="large">
        <PageBreadcrumb pageTitle="Form Update Master Location" />
        {!loading && <FormUpdateMasterLocation id={Number(id)} />}
      </Spin>
    </div>
  );
}
