'use client';

import {redirect, useRouter} from 'next/navigation';
import {
  Button,
  Cascader,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  Switch,
  TreeSelect,
  Space,
} from 'antd';

import {postApiUnits} from '@/api/unit.api';
import {ReqCreateUnitDTO} from '@/lib/commons/dto/request/unit.dto';
import {IUnit} from '@/lib/commons/interfaces';
import React, {useEffect, useState} from 'react';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import Label from '../Label';
import {postApiPropertyPic} from '@/api/property-pic.api';

type FormCreateProps = {
  property_id: number;
};

const FormCreatePic: React.FC<FormCreateProps> = ({property_id}) => {
  const [error, setError] = useState<string>();
  //   const [loading, setLoading] = useState(false);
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
    const valuesForm = await form.validateFields();

    const formData = {
      property_id,
      pic_phone: valuesForm.pic_phone,
      pic_name: valuesForm.pic_name,
    };

    try {
      const sendData = await postApiPropertyPic(formData);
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
      <Label className="m-5">Create PIC</Label>
      <div className="space-y-6 p-4 sm:p-6">
        <Form
          key={'id'}
          {...layout}
          form={form}
          name="control-hooks"
          onFinish={submitData}
          style={{width: 900}}
        >
          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-3 gap-6 mr-5 ml-5">
              <Form.Item
                name="pic_name"
                label="PIC Name"
                rules={[{required: true}]}
              >
                <Input type="text" />
              </Form.Item>

              <Form.Item
                name="pic_phone"
                label="PIC Phone"
                rules={[{required: true}]}
              >
                <Input type="text" />
              </Form.Item>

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
          </div>
        </Form>
      </div>
    </div>
  );
};

export default FormCreatePic;
