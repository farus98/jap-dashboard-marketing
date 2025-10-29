'use client';

import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';
import useSWR from 'swr';

import {fetcher} from '@/lib/utils/fetcher';
import TableLastUpdatedProperty from '@/components/templates/tables/TableLastUpdatedProperty';

const CardChartTable: React.FC<any> = ({data}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Data Updated
        </h3>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar mt-5">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2">
          <TableLastUpdatedProperty properties={data.tabels} />
        </div>
      </div>
    </div>
  );
};

export default CardChartTable;
