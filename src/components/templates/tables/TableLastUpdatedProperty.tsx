'use client';

import React from 'react';
import {Table} from 'antd';
import type {TableProps} from 'antd';

// interface DataType {
//   key: string;
//   name: string;
//   age: number;
//   address: string;
//   tags: string[];
// }
interface DataType {
  //   key: React.Key;
  property_id: React.Key;
  name: string;
  location: string;
  updated_at: string;
}

const columns: TableProps<DataType>['columns'] = [
  {title: 'Id', dataIndex: 'property_id'},
  {
    title: 'Property Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Location',
    dataIndex: 'location',
    key: 'location',
  },
  {
    title: 'Updated At',
    dataIndex: 'updated_at',
    key: 'updated_at',
  },
];

type Props = {
  properties: DataType[];
};

const TableLastUpdatedProperty: React.FC<Props> = ({properties}) => {
  return (
    <div>
      <Table<DataType> columns={columns} dataSource={properties} />
    </div>
  );
};

export default TableLastUpdatedProperty;
