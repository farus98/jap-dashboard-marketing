'use client';

import React from 'react';
import {useRouter} from 'next/navigation';

import '@ant-design/v5-patch-for-react-19';
import {Empty} from 'antd';

import {IMasterLocation} from '@/lib/commons/interfaces';

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '../../atoms/ui/table';
import Badge from '../../atoms/ui/badge/Badge';
import {PencilIcon, TrashBinIcon} from '../../../../public/icons';

type TableProps = {
  masterLocations: IMasterLocation[];
  page: number;
  limit: number;
  onDelete: (id: number) => void;
  adminRole: string | undefined;
  setLoading: () => void;
};

const TableMasterLocation: React.FC<TableProps> = ({
  masterLocations,
  page,
  limit,
  onDelete,
  adminRole,
  setLoading,
}) => {
  const router = useRouter();

  const handleEdit = (masterLocation_id: number) => {
    setLoading();
    router.push(`/form/update-master-location/${masterLocation_id}`);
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
                  Location Name
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Position
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Activate Homepage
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
              {masterLocations.map(
                (masterLocation: IMasterLocation, index: number) => (
                  <TableRow key={masterLocation.id}>
                    <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                      {page > 1 ? limit * page - limit + index + 1 : index + 1}
                    </TableCell>

                    <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                      {masterLocation.location_name}
                    </TableCell>

                    <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                      {masterLocation.position}
                    </TableCell>

                    <TableCell className="px-5 py-3 text-gray-700 text-start pl-12 text-theme-sm dark:text-gray-400 ">
                      <Badge
                        size="sm"
                        color={
                          masterLocation.activate_home ? 'primary' : 'dark'
                        }
                      >
                        {masterLocation.activate_home
                          ? 'activated'
                          : 'no activated'}
                      </Badge>
                    </TableCell>

                    <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                      {masterLocation.created_at}
                    </TableCell>

                    {adminRole && adminRole == 'admin' && (
                      <TableCell className="px-5 py-4 flex">
                        <button
                          className="hover:text-primary"
                          onClick={() => handleEdit(masterLocation.id)}
                        >
                          <PencilIcon className="dark:text-white/90 mr-5" />
                        </button>

                        <button
                          className="hover:text-primary dark:text-white/90"
                          onClick={() => onDelete(masterLocation.id)}
                        >
                          <TrashBinIcon className="dark:text-white/90" />
                        </button>
                      </TableCell>
                    )}
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>

          {masterLocations.length === 0 && (
            <div className="m-20">
              <Empty />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TableMasterLocation;
