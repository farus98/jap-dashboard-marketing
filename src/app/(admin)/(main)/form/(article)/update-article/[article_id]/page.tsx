'use client';

import React, {useEffect, useState} from 'react';
import {useParams, useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import FormUpdateArticle from '@/components/templates/form/article/UpdateArticleForm';
import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import {getCookieUserRole} from '@/lib/helper';

export default function UpdateArticleForm() {
  const params = useParams();
  const {article_id} = params; // Menangkap id dari URL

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
        {!loading && <FormUpdateArticle articleId={article_id} />}
      </Spin>
    </div>
  );
}
