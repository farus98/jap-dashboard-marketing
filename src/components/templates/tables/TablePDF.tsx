'use client';

import React, {useState, useRef, useEffect} from 'react';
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
  property_ids: any;
  setPropertyIds: any;
  location: any;
  datas?: any[];
};

const TablePDF: React.FC<TablePropsPDF> = ({
  properties,
  property_ids,
  setPropertyIds,
  location,
  datas,
}) => {
  type DataIndex = keyof DataType;

  // Handle search box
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
    {title: 'Property ID', dataIndex: 'property_id'},
    {
      title: 'Property Name',
      dataIndex: 'property_name',
      ...getColumnSearchProps('property_name'),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      filters: Object.values(LocationEnum).map(loc => {
        return {text: loc, value: loc};
      }),
      onFilter: (value, record) =>
        record.location.indexOf(value as string) === 0,
    },
    {title: 'Property Type', dataIndex: 'property_type'},
  ];

  const unitColumn: TableColumnsType<IUnit> = [
    {title: 'Floor', dataIndex: 'floor', key: 'floor'},
    {title: 'Condition', dataIndex: 'condition', key: 'condition'},
    {title: 'Luasan', dataIndex: 'size', key: 'size'},
  ];

  // State untuk seleksi parent dan child
  const [selectedParentKeys, setSelectedParentKeys] = useState<React.Key[]>([]);
  const [selectedChildKeys, setSelectedChildKeys] = useState<
    Record<string, React.Key[]>
  >({});

  // Fungsi untuk mengecek apakah parent harus dipilih
  const checkParentSelection = (parentKey: any, units: IUnit[]) => {
    const allChildKeys = units.map(unit => unit.unit_id);
    const selectedChilds = selectedChildKeys[parentKey] || [];
    return (
      allChildKeys.length > 0 &&
      allChildKeys.every(key => selectedChilds.includes(key))
    );
  };

  // Memperbarui selectedParentKeys berdasarkan seleksi child
  useEffect(() => {
    const newSelectedParents = properties
      .filter(property =>
        checkParentSelection(property.key, property.units || [])
      )
      .map(property => property.key);
    setSelectedParentKeys(newSelectedParents);

    // Update property_ids untuk kebutuhan Anda
    const allSelectedChildIds = Object.values(selectedChildKeys).flat();
    setPropertyIds([...newSelectedParents, ...allSelectedChildIds]);
  }, [selectedChildKeys, properties, setPropertyIds]);

  // Row selection untuk parent
  const rowSelection: TableProps<DataType>['rowSelection'] = {
    selectedRowKeys: selectedParentKeys,
    onChange: (selectedRowKeys: React.Key[], selectedRows: DataType[]) => {
      setSelectedParentKeys(selectedRowKeys);
      if (selectedRows.length > 0) {
        location(selectedRows[0].location); // Update lokasi jika ada
      }
    },
  };

  // Render child rows
  const expandedRowRender = (record: DataType | any) => {
    const parentKey = record.key;
    const childSelection: TableProps<IUnit>['rowSelection'] = {
      selectedRowKeys: selectedChildKeys[parentKey] || [],
      onChange: (selectedRowKeys: React.Key[], selectedRows: IUnit[]) => {
        setSelectedChildKeys(prev => ({
          ...prev,
          [parentKey]: selectedRowKeys,
        }));
      },
    };

    return (
      <Table<IUnit>
        rowSelection={{type: 'checkbox', ...childSelection}}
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
        // rowSelection={{type: 'checkbox', ...rowSelection}}
        columns={columns}
        rowKey={'property_id'}
        expandable={{expandedRowRender, defaultExpandedRowKeys: ['0']}}
        dataSource={properties}
      />
    </div>
  );
};

export default TablePDF;
