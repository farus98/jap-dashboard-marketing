'use client';
import React, {useEffect, useState} from 'react';

import dynamic from 'next/dynamic';
const ReactQuill = dynamic(
  () => import('react-quill-new').then(mod => mod.default),
  {
    ssr: false,
    loading: () => <p>Loading editor...</p>,
  }
);
import 'react-quill-new/dist/quill.snow.css';
import '@ant-design/v5-patch-for-react-19';
import {PlusOutlined} from '@ant-design/icons';
import {Image, Spin, Upload, message} from 'antd';
import type {GetProp, UploadFile, UploadProps} from 'antd';

import ComponentCard from '../../../atoms/common/ComponentCard';
import Button from '../../../atoms/ui/button/Button';
import Form from '../Form';
import Input from '../input/InputField';
import Label from '../Label';
import Radio from '../input/Radio';

import {StatusPublishEnum} from '@/lib/commons/enums';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

import {IArticleDetail} from '@/lib/commons/interfaces/article.interface';
import {postApiArticle} from '@/api/article.api';
import {uploadImages, uploadImagesAntd} from '@/api/media.api';
import {MediaReferenceType} from '@/lib/commons/enums/media.enum';

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

export default function FormArticle() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  //untuk thumbnail
  const [thumbnail, setThumbnail] = useState();
  const [preview, setPreview] = useState();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    if (!thumbnail) {
      setPreview(undefined);
      return;
    }

    const objectUrl: any = URL.createObjectURL(thumbnail);
    setPreview(objectUrl);

    // Cleanup
    return () => URL.revokeObjectURL(objectUrl);
  }, [thumbnail]);

  const handleThumbnailChange = (e: any) => {
    if (!e.target.files || e.target.files.length === 0) {
      setThumbnail(undefined);
      return;
    }
    // Memilih file pertama
    setThumbnail(e.target.files[0]);
  };

  //for image activity
  //for image
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const handleChange: UploadProps['onChange'] = ({fileList: newFileList}) => {
    setFileList(newFileList);
  };

  const uploadButton = (
    <button style={{border: 0, background: 'none'}} type="button">
      <PlusOutlined />
      <div style={{marginTop: 8}}>Upload</div>
    </button>
  );

  //list interface
  const [title, setTitle] = useState('');
  const [content, setContent] = useState<string>('');
  const [statusPublish, setStatusPublish] = useState('');
  const [youtube, setYoutube] = useState<string>('');
  const [tags, setTags] = useState<string>();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data: any = {
        title,
        content,
        status_publish: statusPublish,
        url_youtube: youtube,
        tags: tags,
      };

      const submitForm: ResponseAPI<IArticleDetail> = await postApiArticle(
        data
      );

      const articleId = submitForm.data.article_id ?? 0;

      if (submitForm.error) {
        setLoading(false);
        setError('Submit Gagal ' + submitForm.error_data[0].message);
      } else {
        await Promise.all([
          uploadImages(
            [thumbnail],
            articleId,
            MediaReferenceType.ARTICLE,
            articleId.toString()
          ),
          uploadImagesAntd(
            fileList,
            articleId,
            MediaReferenceType.ACTIVITY,
            articleId.toString()
          ),
        ]);
        setLoading(false);
        window.location.href = '/article';
      }
    } catch (error) {
      setLoading(false);
      setError('Tidak dapat terhubung ke server');
    }
  };

  return (
    <Spin spinning={loading} tip="Loading..." size="large">
      <ComponentCard title="Create Article">
        <Form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            <div>
              <Label className="mb-4">Title</Label>
              <Input
                type="text"
                placeholder="Title"
                defaultValue={title}
                onChange={e => setTitle(e.target.value)}
              />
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

            <div className="mb-5">
              <Label className="mb-5">Thumbnail</Label>

              <div className="flex">
                <div className="w-[350px] h-[300px]">
                  <img
                    src={thumbnail ? preview : '/images/common/no-image.jpg'}
                    alt="Preview"
                    className="rounded-xl w-full h-full"
                    width={50}
                    height={50}
                  />
                </div>

                <div className="flex w-[200px] h-[300px] items-center ml-10">
                  <input
                    type="file"
                    id="fileInput"
                    accept="image/*"
                    onChange={handleThumbnailChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="fileInput"
                    className="flex items-center w-full h-[150px] p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors"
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

            <Label className="mt-5">Image Activitiy (5 file) Opsional</Label>
            <div>
              <Upload
                listType="picture-card"
                fileList={fileList}
                onPreview={handlePreview}
                onChange={handleChange}
                beforeUpload={file => {
                  setFileList([...fileList, file]);
                  const isImage = file.type.startsWith('image/');
                  if (!isImage) {
                    message.error('Hanya file gambar yang diperbolehkan!');
                    return Upload.LIST_IGNORE;
                  }

                  const isLt5M = file.size / 1024 / 1024 < 5;
                  if (!isLt5M) {
                    message.error('Ukuran gambar maksimal 5MB!');
                    return Upload.LIST_IGNORE;
                  }
                  return false;
                }}
                accept="image/*"
              >
                {fileList.length >= 5 ? null : uploadButton}
              </Upload>
              {previewImage && (
                <Image
                  wrapperStyle={{display: 'none'}}
                  preview={{
                    visible: previewOpen,
                    onVisibleChange: visible => setPreviewOpen(visible),
                    afterOpenChange: visible => !visible && setPreviewImage(''),
                  }}
                  src={previewImage}
                />
              )}
            </div>

            <div>
              <Label className="mb-4">Content</Label>
              {/* <ReactQuill theme="snow" value={content} onChange={setContent} /> */}
              {isMounted && (
                <ReactQuill
                  theme="snow"
                  value={content}
                  onChange={setContent}
                />
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label className="mb-4">Url Youtube</Label>
                <Input
                  type="text"
                  placeholder="url youtube"
                  defaultValue={youtube}
                  onChange={e => setYoutube(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label className="mb-4">Tags</Label>
              <Input
                type="text"
                placeholder="Tags"
                defaultValue={tags}
                onChange={e => setTags(e.target.value)}
              />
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
