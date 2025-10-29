'use client';

import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import FormCreateFeedback from '@/components/templates/form/feedback/FormCreateFeedback';
import {getCookieUserRole} from '@/lib/helper';

export default function PageCreateFeedback() {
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
        <PageBreadcrumb pageTitle="Form Create Feedback" />
        {!loading && <FormCreateFeedback />}
      </Spin>
    </div>
  );
}
