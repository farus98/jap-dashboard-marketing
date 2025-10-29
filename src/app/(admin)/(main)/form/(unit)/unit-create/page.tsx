'use client';

import React from 'react';
import {useParams} from 'next/navigation';

import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import FormCreateUnit from '@/components/templates/form/unit/CreateUnit';

const CreateUnit = () => {
  const params = useParams();
  const {office_name} = params; // Menangkap id dari URL

  // const [loading, setLoading] = useState(true);
  // const router = useRouter();
  // useEffect(() => {
  //   getCookieUserRole()
  //     .then(res => {
  //       if (!res || res !== 'admin') {
  //         router.push('/blank');
  //       }
  //       setLoading(false);
  //     })
  //     .catch(err => router.push('not-found'));
  // }, []);

  return (
    <div>
      <PageBreadcrumb
        pageTitle={
          'Form Create Unit  ' + office_name?.toString().split(/%20/).join(' ')
        }
      />

      <FormCreateUnit property_id={1} />
    </div>
  );
};

export default CreateUnit;
