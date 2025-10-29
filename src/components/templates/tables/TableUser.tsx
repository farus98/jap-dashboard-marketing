import React from 'react';
import {useRouter} from 'next/navigation';

import {IUserList} from '@/lib/commons/interfaces/user.interface';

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
  users: IUserList[];
  page: number;
  limit: number;
  onDelete: (id: string) => void;
  adminRole: string | undefined;
};

const TableUser: React.FC<TableProps> = ({
  users,
  page,
  limit,
  onDelete,
  adminRole,
}) => {
  const router = useRouter();

  const handleEdit = (username: string) => {
    router.push(`/form/update-user/${username}`);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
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
                  Username
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Email
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Fullname
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Role
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 text-start text-base font-medium text-gray-600 dark:text-white/90"
                >
                  Join Date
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
              {users.map((user: IUserList, index: number) => (
                <TableRow key={user.id}>
                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {page > 1 ? limit * page - limit + index + 1 : index + 1}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {user.username}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {user.email}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {user.first_name} {user.last_name}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {user.role}
                  </TableCell>

                  <TableCell className="px-5 py-3 text-gray-700 text-start text-theme-sm dark:text-gray-400">
                    {user.created_at}
                  </TableCell>

                  {adminRole && adminRole == 'admin' && (
                    <TableCell className="px-5 py-4 flex">
                      <button
                        className="hover:text-primary"
                        onClick={() => handleEdit(user.username)}
                      >
                        <PencilIcon className="dark:text-white/90 mr-5" />
                      </button>

                      <button
                        className="hover:text-primary dark:text-white/90"
                        onClick={() => onDelete(user.username)}
                      >
                        <TrashBinIcon className="dark:text-white/90" />
                      </button>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default TableUser;
