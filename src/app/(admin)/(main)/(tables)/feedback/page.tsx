'use client';

import React, {useEffect, useState} from 'react';
import {redirect} from 'next/navigation';

import {paginationDefault} from '@/lib/commons/const/pagination.const';
import {IFeedback, IPagination, ResponseAPI} from '@/lib/commons/interfaces';

import ComponentCard from '@/components/atoms/common/ComponentCard';
import Pagination from '@/components/templates/tables/Pagination';
import TableFeeback from '@/components/templates/tables/TableFeedback';
import Button from '@/components/atoms/ui/button/Button';
import Select from '@/components/templates/form/Select';

import {PlusIcon} from '../../../../../../public/icons';
import {deleteApiFeedback, fetchApiFeedbackList} from '@/api/feedback.api';
import {getCookieUserRole} from '@/lib/helper';

import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';
import {statusPublishOption} from '@/lib/commons/const/global.const';

const FeddbackList = () => {
  const [feedbacks, setFeedback]: any = useState<IFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState<IPagination>(paginationDefault);
  const [userRole, setUserRole] = useState<string>();

  const limit = 10;

  //get first data
  useEffect(() => {
    fetchApiFeedbackList({page: 1, limit})
      .then(res => {
        console.log('res feedback', res);

        setFeedback(res.data);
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
    const respNextPage: ResponseAPI<IFeedback[]> = await fetchApiFeedbackList({
      page,
      limit,
    });
    setFeedback(respNextPage.data);
    setPagination(respNextPage.pagination);
    setLoading(false);
  }

  const handleDelete = async (feedback_id: number) => {
    setLoading(true);
    const del = await deleteApiFeedback(feedback_id);

    if (del.error) {
      setLoading(false);
      setError(del.error_data[0].message);
    } else {
      nextPage(1);
    }
  };

  const handleCreate = () => {
    setLoading(true);
    redirect('/form/create-feedback');
  };

  const onFilter = async (value: string) => {
    setLoading(true);
    try {
      const search = await fetchApiFeedbackList({
        page: 1,
        limit,
        status_publish: value,
      });

      setFeedback(search.data);
      setPagination(search.pagination);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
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
          <ComponentCard title="List Feedback">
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

              <Select
                options={statusPublishOption}
                placeholder="Status"
                onChange={onFilter}
                className="dark:bg-dark-900 absolute right-7"
                widthFull={false}
              />
            </div>

            <TableFeeback
              feedbacks={feedbacks}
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

export default FeddbackList;
