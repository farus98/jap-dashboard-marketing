'use client';
import React, {useEffect, useState} from 'react';
import {useParams, useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import FormUpdateFeedback from '@/components/templates/form/feedback/FormUpdateFeedback';
import {getCookieUserRole} from '@/lib/helper';

export default function PageUpdateFeedback() {
  const params = useParams();
  const {feedback_id} = params; // Menangkap id dari URL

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
        <PageBreadcrumb pageTitle="Form Update Article" />
        {!loading && <FormUpdateFeedback feedback_id={Number(feedback_id)} />}
      </Spin>
    </div>
  );
}
