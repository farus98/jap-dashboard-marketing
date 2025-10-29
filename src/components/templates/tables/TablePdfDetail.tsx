'use client';

import React, {useState, useRef} from 'react';
import '@ant-design/v5-patch-for-react-19';
import type {
  TableColumnsType,
  TableProps,
  InputRef,
  TableColumnType,
} from 'antd';
import {SearchOutlined} from '@ant-design/icons';
import {Button, Input, Space, Table} from 'antd';
import type {FilterDropdownProps} from 'antd/es/table/interface';

import {IUnit} from '@/lib/commons/interfaces';
import {LocationEnum} from '@/lib/commons/enums';

interface DataType {
  key: React.Key;
  property_id: any;
  property_name: string;
  location: string;
  property_type: string;
  slug?: string;
  units?: IUnit[];
}

type TablePropsPDF = {
  properties: DataType[];
  setSelectedUnit: any;
  selectUnit: any;
};

const TablePDFDetail: React.FC<TablePropsPDF> = ({
  properties,
  setSelectedUnit,
  selectUnit,
}) => {
  type DataIndex = keyof DataType;

  //handle search box
  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');

  const searchInput = useRef<InputRef>(null);

  const handleSearch = (
    selectedKeys: string[],
    confirm: FilterDropdownProps['confirm'],
    dataIndex: DataIndex
  ) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters: () => void) => {
    clearFilters();
    setSearchText('');
  };

  const getColumnSearchProps = (
    dataIndex: DataIndex
  ): TableColumnType<DataType> => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
      close,
    }) => (
      <div style={{padding: 8}} onKeyDown={e => e.stopPropagation()}>
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={e =>
            setSelectedKeys(e.target.value ? [e.target.value] : [])
          }
          onPressEnter={() =>
            handleSearch(selectedKeys as string[], confirm, dataIndex)
          }
          style={{marginBottom: 8, display: 'block'}}
        />
        <Space>
          <Button
            type="primary"
            onClick={() =>
              handleSearch(selectedKeys as string[], confirm, dataIndex)
            }
            icon={<SearchOutlined />}
            size="small"
            style={{width: 90}}
          >
            Search
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{width: 90}}
          >
            Reset
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered: boolean) => (
      <SearchOutlined style={{color: filtered ? '#1677ff' : undefined}} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        .toString()
        .toLowerCase()
        .includes((value as string).toLowerCase()),
    filterDropdownProps: {
      onOpenChange(open) {
        if (open) {
          setTimeout(() => searchInput.current?.select(), 100);
        }
      },
    },
  });

  const columns: TableColumnsType<DataType> = [
    {
      title: 'Property ID',
      dataIndex: 'property_id',
    },
    {
      title: 'Property Name',
      dataIndex: 'property_name',
      ...getColumnSearchProps('property_name'),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      // ...getColumnSearchProps('location'),
      filters: Object.values(LocationEnum).map(loc => {
        return {text: loc, value: loc};
      }),
      onFilter: (value, record) =>
        record.location.indexOf(value as string) === 0,
    },
    {
      title: 'Property Type',
      dataIndex: 'property_type',
    },
  ];

  const unitColumn: TableColumnsType<IUnit> = [
    {title: 'Floor', dataIndex: 'floor', key: 'floor'},
    {title: 'Condition', dataIndex: 'condition', key: 'condition'},
    {title: 'Luasan', dataIndex: 'size', key: 'size'},
  ];

  const [selectedChildKeys, setSelectedChildKeys] = useState<
    Record<string, React.Key[]>
  >({});

  // rowSelection object indicates the need for row selection
  const rowSelection: TableProps<DataType>['rowSelection'] = {
    onChange: (selectedRowsKey: React.Key[], selectedRows: DataType[]) => {},
    // onSelect: (record, selected, selectedRows) => {
    //   console.log('on select row', record, selected, selectedRows);
    // },
    // onSelectAll: (selected, selectedRows, changeRows) => {
    //   console.log('on select all row', selected, selectedRows, changeRows);
    // },
  };

  const expandedRowRender = (record: DataType | any) => {
    const parentKey = record.property_id;
    const rowSelectionUnit: TableProps<DataType>['rowSelection'] = {
      onChange: (
        selectedRowsKeysUnit: React.Key[],
        selectedRowsUnit: any[]
      ) => {
        // setSelectedUnit
        setSelectedUnit(prev => ({
          ...prev,
          [parentKey]: selectedRowsKeysUnit,
          // data: {
          //   property_id: parentKey,
          //   selectedRowsKeysUnit,
          // },
        }));
      },
    };

    return (
      <Table<any>
        rowSelection={{type: 'checkbox', ...rowSelectionUnit}}
        columns={unitColumn}
        dataSource={record.units}
        rowKey="unit_id"
        pagination={false}
      />
    );
  };

  return (
    <div>
      <Table<DataType>
        rowSelection={{type: 'checkbox', ...rowSelection}}
        columns={columns}
        rowKey={'property_id'}
        expandable={{expandedRowRender}}
        dataSource={properties}
      />
    </div>
  );
};

export default TablePDFDetail;
