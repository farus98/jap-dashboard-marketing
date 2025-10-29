'use client';

import React, {useEffect, useState} from 'react';
import {redirect} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import {paginationDefault} from '@/lib/commons/const/pagination.const';
import {
  IMasterLocation,
  IPagination,
  ResponseAPI,
} from '@/lib/commons/interfaces';

import Button from '@/components/atoms/ui/button/Button';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import Pagination from '@/components/templates/tables/Pagination';
import TableMasterLocation from '@/components/templates/tables/TableMasterLocation';

// import Select from '@/components/templates/form/Select';

import {PlusIcon} from '../../../../../../public/icons';
import {getCookieUserRole} from '@/lib/helper';

import {
  fetchApiMasterLocationList,
  deleteApiMasterLocation,
} from '@/api/master-location';

const MasterLocationList = () => {
  const [masterLocation, setMasterLocation]: any = useState<IMasterLocation[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState<IPagination>(paginationDefault);
  const [userRole, setUserRole] = useState<string>();

  const limit = 10;

  //get first data
  useEffect(() => {
    fetchApiMasterLocationList({page: 1, limit})
      .then(res => {
        setMasterLocation(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
    getCookieUserRole().then(res => {
      setUserRole(res);
    });
  }, []);

  async function nextPage(page: number) {
    setLoading(true);
    const respNextPage: ResponseAPI<IMasterLocation[]> =
      await fetchApiMasterLocationList({
        page,
        limit,
      });
    setMasterLocation(respNextPage.data);
    setPagination(respNextPage.pagination);
    setLoading(false);
  }

  const handleDelete = async (id: number) => {
    setLoading(true);
    const del = await deleteApiMasterLocation(id);

    if (del.error) {
      setLoading(false);
      setError(del.error_data[0].message);
    } else {
      nextPage(1);
    }
  };

  const handleCreate = () => {
    setLoading(true);
    redirect('/form/create-master-location');
  };

  return (
    <div>
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <Spin spinning={loading} tip="Loading..." size="large">
          <ComponentCard title="List Master Location">
            <div className="flex">
              {userRole && userRole == 'admin' && (
                <Button
                  className="hover:text-primary"
                  variant="primary"
                  onClick={handleCreate}
                  size="sm"
                  startIcon={<PlusIcon />}
                >
                  Create
                </Button>
              )}
            </div>

            <TableMasterLocation
              masterLocations={masterLocation}
              page={pagination.page}
              limit={limit}
              onDelete={handleDelete}
              setLoading={() => setLoading(true)}
              adminRole={userRole}
            />

            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.total_page}
              onPageChange={nextPage}
            />
          </ComponentCard>
        </Spin>
      </div>
    </div>
  );
};

export default MasterLocationList;
