'use-client';
import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';

import {IArticleList} from '@/lib/commons/interfaces/article.interface';

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '../../atoms/ui/table';
import Badge from '../../atoms/ui/badge/Badge';
import {PencilIcon, TrashBinIcon} from '../../../../public/icons';

import '@ant-design/v5-patch-for-react-19';
import {Empty} from 'antd';

type TableProps = {
  articles: IArticleList[];
  page: number;
  limit: number;
  onDelete: (id: string) => void;
  adminRole: string | undefined;
  setLoading: () => void;
};

const TableArticle: React.FC<TableProps> = ({
  articles,
  page,
  limit,
  onDelete,
  adminRole,
  setLoading,
}) => {
  const router = useRouter();

  const handleEdit = (office_id: string) => {
    setLoading();
    router.push(`/form/update-article/${office_id}`);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
            {/* nanti disini tambahin sort dan filter dan tombol download */}

            {/* Table Header */}
            <TableHeader className="px-6 py-3.5 border-t border-gray-100 border-y bg-gray-50 dark:border-white/[0.05] dark:bg-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  No
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Title
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Author
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Status
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Created Date
                </TableCell>

                {adminRole && adminRole == 'admin' && (
                  <TableCell
                    isHeader
                    className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                  >
                    Action
                  </TableCell>
                )}
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {articles.map((article: IArticleList, index: number) => (
                <TableRow key={article.article_id}>
                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {page > 1 ? limit * page - limit + index + 1 : index + 1}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {article.title}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {article.created_by}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color={
                        article.status_publish === 'Draft'
                          ? 'dark'
                          : article.status_publish === 'Publish'
                          ? 'primary'
                          : 'error'
                      }
                    >
                      {article.status_publish}
                    </Badge>
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {article.created_at}
                  </TableCell>

                  {adminRole && adminRole == 'admin' && (
                    <TableCell className="px-5 py-4 flex">
                      <button
                        className="hover:text-primary"
                        onClick={() =>
                          handleEdit(article.article_id.toString())
                        }
                      >
                        <PencilIcon className="dark:text-white/90 mr-5" />
                      </button>

                      <button
                        className="hover:text-primary dark:text-white/90"
                        onClick={() => onDelete(article.article_id.toString())}
                      >
                        <TrashBinIcon className="dark:text-white/90" />
                      </button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {articles.length === 0 && (
            <div className="m-20">
              <Empty />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TableArticle;
