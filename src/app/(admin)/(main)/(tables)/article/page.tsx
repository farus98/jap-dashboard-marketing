'use client';

import React, {useEffect, useState, FormEvent, useRef} from 'react';
import {redirect} from 'next/navigation';

import {IArticleList} from '@/lib/commons/interfaces/article.interface';
import {fetchApiArticleList, deleteApiArticle} from '@/api/article.api';
import {paginationDefault} from '@/lib/commons/const/pagination.const';
import {IPagination, ResponseAPI} from '@/lib/commons/interfaces';

import ComponentCard from '@/components/atoms/common/ComponentCard';
import Pagination from '@/components/templates/tables/Pagination';
import TableArticle from '@/components/templates/tables/TableArticle';
import Button from '@/components/atoms/ui/button/Button';
import SearchInput from '@/components/templates/form/input/SearchInput';
import Select from '@/components/templates/form/Select';

import {PlusIcon} from '../../../../../../public/icons';

import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';
import {getCookieUserRole} from '@/lib/helper';
import {statusPublishOption} from '@/lib/commons/const/global.const';

const ArticleList = () => {
  const [articles, setArticles]: any = useState<IArticleList[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState<IPagination>(paginationDefault);
  const [userRole, setUserRole] = useState<string>();

  const limit = 10;

  //get first data
  useEffect(() => {
    fetchApiArticleList({page: 1, limit})
      .then(res => {
        setArticles(res.data);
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
    const respNextPage: ResponseAPI<IArticleList[]> = await fetchApiArticleList(
      {page, limit}
    );
    setArticles(respNextPage.data);
    setPagination(respNextPage.pagination);
    setLoading(false);
  }

  const handleDelete = async (article_id: string) => {
    setLoading(true);
    const del = await deleteApiArticle(article_id);

    if (del.error) {
      setLoading(false);
      setError(del.error_data[0].message);
    } else {
      nextPage(1);
    }
  };

  const handleCreate = () => {
    setLoading(true);
    redirect('/form/create-article');
  };

  const searchTerm = useRef<HTMLInputElement>(null);

  const onSearch = (e: FormEvent) => {
    e.preventDefault(); // Mencegah reload halaman
    const searchValue = searchTerm.current?.value;
    console.log('search article');

    setLoading(true);
    fetchApiArticleList({page: 1, limit, search_keyword: searchValue})
      .then(res => {
        console.log('res', res.data);

        setArticles(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  };

  const onFilter = async (value: string) => {
    setLoading(true);

    fetchApiArticleList({page: 1, limit, status_publish: value})
      .then(res => {
        setArticles(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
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
          <ComponentCard title="List Article">
            <div className="flex">
              {userRole && userRole === 'admin' && (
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
                className={
                  userRole && userRole === 'admin'
                    ? 'dark:bg-dark-900 absolute left-32'
                    : ''
                }
                widthFull={false}
              />

              <SearchInput onSubmit={onSearch} searchInput={searchTerm} />
            </div>

            <TableArticle
              articles={articles}
              page={pagination?.page}
              limit={limit}
              onDelete={handleDelete}
              adminRole={userRole}
              setLoading={() => {
                setLoading(true);
              }}
            />

            <Pagination
              currentPage={pagination?.page}
              totalPages={pagination?.total_page}
              onPageChange={nextPage}
            />
          </ComponentCard>
        </Spin>
      </div>
    </div>
  );
};

export default ArticleList;
