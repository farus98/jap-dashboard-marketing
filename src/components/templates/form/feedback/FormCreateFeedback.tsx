'use client';

import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';

import dynamic from 'next/dynamic';
const ReactQuill = dynamic(
  () => import('react-quill-new').then(mod => mod.default),
  {
    ssr: false,
    loading: () => <p>Loading editor...</p>,
  }
);
// import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import ComponentCard from '../../../atoms/common/ComponentCard';
import Button from '../../../atoms/ui/button/Button';
import Form from '../Form';
import Input from '../input/InputField';
import Label from '../Label';
import Radio from '../input/Radio';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';
import {IFeedback} from '@/lib/commons/interfaces';
import {ReqCreateFeedbackDTO} from '@/lib/commons/dto/request/feedback.dto';
import {postApiFeedback} from '@/api/feedback.api';
import {uploadImages} from '@/api/media.api';
import {MediaReferenceType} from '@/lib/commons/enums/media.enum';

import {StatusPublishEnum} from '@/lib/commons/enums';

export default function FormCreateFeedback() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  //untuk thumbnail
  const [thumbnail, setThumbnail] = useState();
  const [preview, setPreview] = useState();

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    if (typeof window === 'undefined') return; // Skip di server

    if (!thumbnail) {
      setPreview(undefined);
      return;
    }
    const objectUrl: any = URL.createObjectURL(thumbnail);
    setPreview(objectUrl);

    // // Cleanup
    // return () => URL.revokeObjectURL(objectUrl);
    return () => {
      if (typeof window !== 'undefined') {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [thumbnail]);

  const handleThumbnailChange = (e: any) => {
    if (!e.target.files || e.target.files.length === 0) {
      setThumbnail(undefined);
      return;
    }
    // Memilih file pertama
    setThumbnail(e.target.files[0]);
  };

  //list interface
  const [profile_name, setProfileName] = useState<string>('');
  const [comment, setComment] = useState<string>('');
  const [statusPublish, setStatusPublish] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    const data: ReqCreateFeedbackDTO = {
      profile_name,
      // profile_image: thumbnail,
      comment,
      status_publish: statusPublish,
    };

    try {
      const submitForm: ResponseAPI<IFeedback> = await postApiFeedback(data);

      if (submitForm.error) {
        setLoading(false);
        setError('Submit Gagal ' + submitForm.error_data[0].message);
      } else {
        const feedbackId = submitForm.data.feedback_id ?? 0;

        await uploadImages(
          [thumbnail],
          feedbackId,
          MediaReferenceType.FEEDBACK,
          feedbackId.toString()
        );

        setLoading(false);
        router.push('/feedback');
      }
    } catch (error) {
      setLoading(false);
      setError('Tidak dapat terhubung ke server');
    }
  };

  return (
    <Spin spinning={loading} tip="Loading..." size="large">
      <ComponentCard title="Create Feedback">
        <Form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            <div>
              <Label className="mb-4">Profile Name</Label>
              <Input
                type="text"
                placeholder="profile name"
                defaultValue={profile_name}
                onChange={e => setProfileName(e.target.value)}
              />
            </div>

            <div className="mb-5">
              <Label className="mb-5">Profile Image</Label>

              <div className="flex">
                <div className="w-[250px] h-[200px]">
                  <img
                    src={thumbnail ? preview : '/images/common/no-image.jpg'}
                    alt="Preview"
                    className="rounded-xl w-full h-full"
                    width={50}
                    height={50}
                  />
                </div>

                <div className="flex w-[200px] h-[200px] items-center ml-10">
                  <input
                    type="file"
                    id="fileInput"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="fileInput"
                    className="flex items-center block w-full h-[150px] p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
                  >
                    <div className="text-center">
                      <p className="text-gray-600">Klik untuk memilih gambar</p>
                      <p className="text-sm text-gray-500">
                        Format yang didukung: JPEG, PNG
                      </p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="col-span-full">
              <Label className="mb-5">Status Publish</Label>
              <div className="flex flex-wrap gap-6">
                <Radio
                  id="radio1"
                  name="Draft"
                  value={StatusPublishEnum.DRAFT}
                  checked={statusPublish === StatusPublishEnum.DRAFT}
                  onChange={e => {
                    setStatusPublish(StatusPublishEnum.DRAFT);
                  }}
                  label="Draft"
                />

                <Radio
                  id="radio2"
                  name="Publish"
                  value={StatusPublishEnum.PUBLISH}
                  checked={statusPublish === StatusPublishEnum.PUBLISH}
                  onChange={e => {
                    setStatusPublish(StatusPublishEnum.PUBLISH);
                  }}
                  label="Publish"
                />

                <Radio
                  id="radio3"
                  name="Unpublish"
                  value={StatusPublishEnum.UNPUBLISH}
                  checked={statusPublish === StatusPublishEnum.UNPUBLISH}
                  onChange={e => {
                    setStatusPublish(StatusPublishEnum.UNPUBLISH);
                  }}
                  label="Unpublish"
                />
              </div>
            </div>

            <div>
              <Label className="mb-4">Comment</Label>
              {isMounted && (
                <ReactQuill
                  theme="snow"
                  value={comment}
                  onChange={setComment}
                />
              )}
              {/* <ReactQuill theme="snow" value={comment} onChange={setComment} /> */}
            </div>

            <div className="col-span-full mt-15">
              <Button className="w-full" size="sm">
                Submit
              </Button>
            </div>
          </div>
        </Form>
      </ComponentCard>
    </Spin>
  );
}
