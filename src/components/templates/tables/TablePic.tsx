'use client';

import React, {useEffect, useState} from 'react';
import {useRouter, redirect} from 'next/navigation';

import {Form, Input, InputNumber, Popconfirm, Table, Typography} from 'antd';

import {IUnit} from '@/lib/commons/interfaces';

import Badge from '../../atoms/ui/badge/Badge';
import {EditableCellUnitProps} from '@/lib/commons/interfaces/table.interface';

import ComponentCard from '@/components/atoms/common/ComponentCard';
import Label from '../form/Label';
import {
  deleteApiPropertyPic,
  fetchApiPropertyPic,
  putApiPropertyPic,
} from '@/api/property-pic.api';

type TableProps = {
  property_id: number;
  // data: any;
};

const TablePic: React.FC<TableProps> = ({property_id}) => {
  const [form] = Form.useForm();
  const router = useRouter();

  const [dataPic, setDataPic] = useState<any[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingKey, setEditingKey] = useState<string | any>('');

  //get first data
  useEffect(() => {
    fetchApiPropertyPic({page: 1, limit: 200, property_id})
      .then(res => {
        setDataPic(res.data);
        setLoading(false);
      })
      .catch(err => {
        setDataPic([]);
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

  const saveEdit = async (key: string) => {
    try {
      const row = (await form.validateFields()) as any;
      console.log('row edit', row);

      const formPic = {
        pic_id: key,
        pic_name: row.pic_name,
        pic_phone: row.pic_phone,
      };

      try {
        const submitData = await putApiPropertyPic(formPic);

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

  const deleteRow = async (id: string) => {
    //delete data
    try {
      await deleteApiPropertyPic(id);
      router.refresh();
    } catch (error) {}
  };

  const columns = [
    {
      title: 'Id',
      key: 'id',
      dataIndex: 'id',
      width: '30%',
      editable: false,
    },
    {
      title: 'PIC Name',
      key: 'pic_name',
      dataIndex: 'pic_name',
      width: '25%',
      align: 'center',
      editable: true,
    },
    {
      title: 'PIC Phone',
      key: 'pic_phone',
      dataIndex: 'pic_phone',
      width: '25%',
      align: 'center',
      editable: true,
    },

    {
      title: 'Action',
      key: 'action',
      dataIndex: 'action',
      align: 'center',
      render: (_: any, record: any) => {
        const editable = isEditing(record);

        return record.id ? (
          editable ? (
            <span>
              <Typography.Link
                onClick={() => saveEdit(record.id)}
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
        inputType: 'text',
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
                required: true,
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
        Tabel PIC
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
            <Table<any>
              components={{
                body: {cell: EditableCell},
              }}
              bordered
              rowKey={'id'}
              dataSource={dataPic}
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

export default TablePic;
