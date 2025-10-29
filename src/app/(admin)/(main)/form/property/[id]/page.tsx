'use client';

import React, {useEffect, useState} from 'react';
import {useParams, useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import FormProperty from '@/components/templates/form/property/PropertyForm';
import TableUnit from '@/components/templates/tables/TableUnit';
import FormCreateUnit from '@/components/templates/form/unit/CreateUnit';
import {getCookieUserRole} from '@/lib/helper';
import FormCreatePic from '@/components/templates/form/property/PropertyPicForm';
import TablePic from '@/components/templates/tables/TablePic';

export default function UpdatePropertyForm() {
  const params = useParams();
  const {id} = params; // Menangkap id dari URL
  const propId = Number(id);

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
        <PageBreadcrumb pageTitle="Form Property" />

        {!loading && (
          <div className="space-y-20">
            <FormProperty
              property_id={propId}
              // setLoading={(value: boolean) => setLoading(value)}
            />

            {propId > 0 && (
              <>
                {/* <FormCreatePic property_id={propId} />
                <TablePic property_id={propId} /> */}
                <FormCreateUnit property_id={propId} />
                <TableUnit property_id={propId} />
              </>
            )}
          </div>
        )}
      </Spin>
    </div>
  );
}
