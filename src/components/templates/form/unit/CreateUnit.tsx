'use client';

import {Button, Form, Input, Radio, Select, Space} from 'antd';

import {postApiUnits} from '@/api/unit.api';
import {ReqCreateUnitDTO} from '@/lib/commons/dto/request/unit.dto';

import React, {useState} from 'react';
import Label from '../Label';

type FormCreateUnitProps = {
  property_id: number;
};

const FormCreateUnit: React.FC<FormCreateUnitProps> = ({property_id}) => {
  const [error, setError] = useState<string>();
  const [form] = Form.useForm();

  const layout = {
    labelCol: {span: 8},
    wrapperCol: {span: 25},
  };

  const tailLayout = {
    wrapperCol: {offset: 3, span: 10},
  };

  const onReset = () => {
    form.resetFields();
  };

  const submitData = async () => {
    const valuesForm = (await form.validateFields()) as ReqCreateUnitDTO;
    const formData: ReqCreateUnitDTO = {
      property_id,
      size: valuesForm.size,
      floor: valuesForm.floor,
      condition: valuesForm.condition,
      available: valuesForm.available,
      rent_price: valuesForm.rent_price,
      pic_name: valuesForm.pic_name,
      pic_phone: valuesForm.pic_phone,
      status: valuesForm.status,
    };
    try {
      const sendData = await postApiUnits(formData);
      if (sendData.error) {
        setError('Submit Gagal ' + sendData.error_data[0].message);
      } else {
        window.location.reload();
        onReset();
      }
    } catch (error) {
      setError('Tidak dapat terhubung ke server');
    }
  };

  return (
    <div
      className={`rounded-2xl grid border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] mx-auto`}
    >
      {/* {loading && <p className="p-4 text-center font-sans">Loading.....</p>}
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
          {error}
        </div>
      )} */}

      <Label className="m-5">Create Unit</Label>
      <div className="space-y-6 p-4 sm:p-6">
        <Form
          key={'id'}
          {...layout}
          form={form}
          name="control-hookss"
          onFinish={submitData}
          style={{width: 900}}
        >
          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-3 gap-6 mr-5 ml-5">
              <Form.Item name="size" label="Size" rules={[{required: true}]}>
                <Input type="number" width={100} />
              </Form.Item>

              <Form.Item name="floor" label="Floor" rules={[{required: true}]}>
                <Input type="text" />
              </Form.Item>

              <Form.Item
                name="condition"
                label="Condition"
                rules={[{required: true}]}
              >
                <Input type="text" />
              </Form.Item>

              <Form.Item
                name="rent_price"
                label="Rent Price"
                rules={[{required: true}]}
              >
                <Input type="number" />
              </Form.Item>

              <Form.Item
                name="pic_name"
                label="Pic Name"
                rules={[{required: true}]}
              >
                <Input type="text" />
              </Form.Item>

              <Form.Item
                name="pic_phone"
                label="Pic_phone"
                rules={[{required: true}]}
              >
                <Input type="text" />
              </Form.Item>

              <Form.Item
                name="status"
                label="Status"
                rules={[{required: true}]}
              >
                <Select>
                  <Select.Option value="Lease">Lease</Select.Option>
                  <Select.Option value="Buy">Buy</Select.Option>
                </Select>
              </Form.Item>

              <Form.Item
                name="available"
                label="Available"
                rules={[{required: true, message: 'Please pick an item!'}]}
              >
                <Radio.Group>
                  <Radio value={true}>Available</Radio>
                  <Radio value={false}>Not Available</Radio>
                </Radio.Group>
              </Form.Item>
            </div>

            <Form.Item {...tailLayout}>
              <Space>
                <Button type="primary" htmlType="submit">
                  Submit
                </Button>
                <Button htmlType="button" onClick={onReset}>
                  Reset
                </Button>
              </Space>
            </Form.Item>
          </div>
        </Form>
      </div>
    </div>
  );
};

export default FormCreateUnit;
