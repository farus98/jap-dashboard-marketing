'use client';

import React, {useEffect, useState} from 'react';
import {useRouter, redirect} from 'next/navigation';

import {Form, Input, InputNumber, Popconfirm, Table, Typography} from 'antd';

import {IUnit} from '@/lib/commons/interfaces';

import Badge from '../../atoms/ui/badge/Badge';
import {EditableCellUnitProps} from '@/lib/commons/interfaces/table.interface';
import {deleteApIUnit, fetchApiunits, putApIUnit} from '@/api/unit.api';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import Label from '../form/Label';
import {ReqUpdateUnitDTO} from '@/lib/commons/dto/request/unit.dto';

type TableUnitProps = {
  property_id: number;
};

const TableUnit: React.FC<TableUnitProps> = ({property_id}) => {
  const [form] = Form.useForm();
  const router = useRouter();

  const [dataUnits, setDataUnits] = useState<IUnit[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingKey, setEditingKey] = useState<string | any>('');

  //get first data
  useEffect(() => {
    fetchApiunits({page: 1, limit: 200, property_id})
      .then(res => {
        setDataUnits(res.data);
        setLoading(false);
      })
      .catch(err => {
        setDataUnits([]);
        setError(err);
        setLoading(false);
      });
  }, [property_id]);

  const isEditing = (record: IUnit) => record.unit_id === editingKey;
  const edit = (record: Partial<IUnit> & {unit_id: React.Key}) => {
    form.setFieldsValue({name: '', age: '', address: '', ...record});
    setEditingKey(record.unit_id);
  };

  const cancel = () => {
    setEditingKey('');
  };

  function stringToBooleanSafe(str) {
    if (typeof str !== 'string') return false;
    return str.toLowerCase() === 'true';
  }

  const saveEdit = async (key: string) => {
    try {
      const row = (await form.validateFields()) as any;
      console.log('row edit', row);

      const formUnit: ReqUpdateUnitDTO = {
        unit_id: key,
        property_id,
        size: row.size,
        floor: row.floor,
        condition: row.condition,
        available: stringToBooleanSafe(row.available),
        rent_price: row.rent_price,

        pic_name: row.pic_name,
        pic_phone: row.pic_phone,
        status: row.status,
      };

      try {
        const submitData = await putApIUnit(formUnit);

        if (submitData.error) {
          setError('Submit Gagal ' + submitData.error_data[0].message);
        } else {
          window.location.reload();
        }
      } catch (error) {
        setError('form error submit:');
      }
    } catch (errInfo) {
      console.log('Validate Failed:', errInfo);
    }
  };

  const deleteRow = async (unit_id: string) => {
    //delete data
    try {
      await deleteApIUnit(unit_id);
      router.refresh();
    } catch (error) {}
  };

  const columns = [
    {
      title: 'Unit Id',
      key: 'unit_id',
      dataIndex: 'unit_id',
      width: '10%',
      editable: false,
    },
    {
      title: 'Status',
      key: 'status',
      dataIndex: 'status',
      width: '8%',
      align: 'center',
      editable: true,
    },
    {
      title: 'Floor',
      key: 'floor',
      dataIndex: 'floor',
      width: '10%',
      align: 'center',
      editable: true,
    },
    {
      title: 'Size',
      key: 'size',
      dataIndex: 'size',
      width: '10%',
      align: 'center',
      editable: true,
    },
    {
      title: 'Condition',
      key: 'condition',
      dataIndex: 'condition',
      width: '10%',
      align: 'center',
      editable: true,
    },
    {
      title: 'Available',
      key: 'available',
      dataIndex: 'available',
      width: '10%',
      editable: true,
      align: 'center',
      render: (_: any, record: IUnit) => {
        console.log('rec', record.unit_id);

        return record.unit_id ? (
          <Badge size="md" color={record.available ? 'primary' : 'error'}>
            {record.available ? 'Available' : 'Lease'}
          </Badge>
        ) : null;
      },
    },
    {
      title: 'Rent Price',
      key: 'rent_price',
      dataIndex: 'rent_price',
      width: '10%',
      align: 'center',
      editable: true,
    },

    {
      title: 'Pic Name',
      key: 'pic_name',
      dataIndex: 'pic_name',
      width: '10%',
      align: 'center',
      editable: true,
    },
    {
      title: 'Pic Phone',
      key: 'pic_phone',
      dataIndex: 'pic_phone',
      width: '10%',
      align: 'center',
      editable: true,
    },
    {
      title: 'Action',
      key: 'action',
      dataIndex: 'action',
      align: 'center',
      render: (_: any, record: IUnit) => {
        const editable = isEditing(record);

        return record.unit_id ? (
          editable ? (
            <span>
              <Typography.Link
                onClick={() => saveEdit(record.unit_id)}
                style={{marginInlineEnd: 8}}
              >
                Save
              </Typography.Link>
              <Popconfirm title="Sure to cancel?" onConfirm={cancel}>
                <a>Cancel</a>
              </Popconfirm>
            </span>
          ) : (
            <>
              <Typography.Link
                disabled={editingKey !== ''}
                onClick={() => edit(record)}
              >
                Edit
              </Typography.Link>
              <button
                className="ml-5 text-red-600 hover:bg-red-50 dark:bg-red-200/15 dark:text-red-200 shadow-theme-xs"
                onClick={() => deleteRow(record.unit_id)}
              >
                Remove
              </button>
            </>
          )
        ) : null;
      },
    },
  ];

  const mergedColumns: any['columns'] = columns.map(col => {
    if (!col.editable) {
      return col;
    }
    return {
      ...col,
      onCell: (record: any) => ({
        record,
        inputType:
          col.dataIndex === 'available'
            ? 'boolean'
            : col.dataIndex === 'rent_price'
            ? 'number'
            : 'text',
        dataIndex: col.dataIndex,
        title: col.title,
        editing: isEditing(record),
      }),
    };
  });

  const EditableCell: React.FC<
    React.PropsWithChildren<EditableCellUnitProps>
  > = ({
    editing,
    dataIndex,
    title,
    inputType,
    record,
    index,
    children,
    ...restProps
  }) => {
    const inputNode = inputType === 'number' ? <InputNumber /> : <Input />;

    return (
      <td {...restProps}>
        {editing ? (
          <Form.Item
            name={dataIndex}
            style={{margin: 0}}
            rules={[
              {
                required: false,
                message: `Please Input ${title}!`,
              },
            ]}
          >
            {inputNode}
          </Form.Item>
        ) : (
          children
        )}
      </td>
    );
  };

  return (
    <ComponentCard title="">
      <Label className="text-center text-xl font-semibold text-gray-800 dark:text-white/90">
        Tabel Unit
      </Label>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        <div className="max-w-full overflow-x-auto min-w-[1102px] text-center">
          {loading && <p className="p-4 text-center font-sans">Loading.....</p>}
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          <Form form={form} component={false}>
            <Table<IUnit>
              components={{
                body: {cell: EditableCell},
              }}
              bordered
              rowKey={'unit_id'}
              dataSource={dataUnits}
              columns={mergedColumns}
              rowClassName="editable-row"
              pagination={{onChange: cancel}}
            />
          </Form>
        </div>
      </div>
    </ComponentCard>
  );
};

export default TableUnit;
