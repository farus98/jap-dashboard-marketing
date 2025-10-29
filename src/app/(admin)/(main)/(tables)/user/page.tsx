'use client';

import React, {useEffect, useState} from 'react';
import {redirect} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import {deleteUser, fetchUserList} from '@/api/user.api';
import {IUserList} from '@/lib/commons/interfaces/user.interface';
import {
  IPagination,
  ResponseAPI,
} from '@/lib/commons/interfaces/http.interface';

import TableUser from '@/components/templates/tables/TableUser';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import Pagination from '@/components/templates/tables/Pagination';
import Button from '@/components/atoms/ui/button/Button';
import Alert from '@/components/atoms/ui/alert/Alert';
import Select from '@/components/templates/form/Select';

import {getCookieUserRole} from '@/lib/helper';
import {roleOptions} from '@/lib/commons/const';

const UserList = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [users, setUsers]: any = useState<any[]>([]);
  const [userRole, setUserRole] = useState<string>();

  const [page, setPage] = useState<IPagination>({
    page: 1,
    total: 0,
    total_page: 1,
  });

  const limit = 20;

  useEffect(() => {
    async function fetchUsers() {
      try {
        const resp: ResponseAPI<IUserList[]> = await fetchUserList({
          page: 1,
          limit,
        });

        setLoading(false);

        if (resp.meta?.code == 200) {
          setUsers(resp.data);
          setPage(resp.pagination);
        } else {
          setError(resp.error_data[0].message);
        }
      } catch (error: any) {
        setError(error);
      }
    }
    fetchUsers();
    getCookieUserRole().then(res => {
      setUserRole(res);
    });
  }, []);

  async function nextPage(page: number) {
    try {
      const respNextPage: ResponseAPI<IUserList[]> = await fetchUserList({
        page,
        limit,
      });

      if (respNextPage.meta?.code == 200) {
        setUsers(respNextPage.data);
        setPage(respNextPage.pagination);
      } else {
        setError(respNextPage.error_data[0].message);
      }
    } catch (error: any) {
      setError(error);
    }
  }

  const handleDelete = async (username: string) => {
    setLoading(true);
    const del = await deleteUser(username);
    if (del.error) {
      setLoading(false);
      setError(del.error_data[0].message);
    } else {
      nextPage(1);
    }
  };

  const handleCreate = () => {
    setLoading(true);
    redirect('/form/create-user');
  };

  const onFilter = async (value: string) => {
    setLoading(true);
    try {
      const search = await fetchUserList({
        page: 1,
        limit,
        role: value,
      });

      setUsers(search.data);
      setPage(search.pagination);
      setLoading(false);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div>
      {/* <PageBreadcrumb pageTitle="Task Kanban" /> */}
      <div className="space-y-6">
        {error && (
          <Alert
            variant="error"
            title="Error Message"
            message={error}
            showLink={false}
          />
        )}

        <Spin spinning={loading} tip="Loading..." size="large">
          <ComponentCard title="List Users">
            <div className="flex">
              {userRole && userRole == 'admin' && (
                <Button
                  className="hover:text-primary"
                  variant="primary"
                  onClick={handleCreate}
                  size="sm"
                >
                  Create
                </Button>
              )}

              <Select
                options={roleOptions}
                placeholder="Role"
                onChange={onFilter}
                className="dark:bg-dark-900 absolute right-7"
                widthFull={false}
              />
            </div>

            <TableUser
              users={users}
              page={page.page}
              limit={limit}
              onDelete={handleDelete}
              adminRole={userRole}
            />

            <Pagination
              currentPage={page.page}
              totalPages={page.total_page}
              onPageChange={nextPage}
            />
          </ComponentCard>
        </Spin>
      </div>
    </div>
  );
};

export default UserList;
