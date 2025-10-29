'use client';

import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';

import ComponentCard from '../../../atoms/common/ComponentCard';
import Form from '../Form';
import Input from '../input/InputField';
import Button from '../../../atoms/ui/button/Button';
import Label from '../Label';
import Radio from '../input/Radio';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';
import {isUrl} from '@/lib/helper/cek-file';
import {IMasterLocation} from '@/lib/commons/interfaces';
import {uploadImageNew, uploadImages} from '@/api/media.api';
import {MediaReferenceType} from '@/lib/commons/enums/media.enum';

import {
  fetchApiMasterLocationDetail,
  putApiMasterLocation,
} from '@/api/master-location';
import {ReqUpdateMasterLocationDTO} from '@/lib/commons/dto/request/master-location.dto';
import Switch from '../switch/Switch';

type UpdateProps = {
  id: number;
};

const FormUpdateMasterLocation: React.FC<UpdateProps> = ({id}) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  //list interface
  const [location_name, setLocationName] = useState<string>('');
  const [activate_homepage, setActiveHomepage] = useState<boolean>(false);
  const [position, setPosition] = useState<number>();
  // let activateHomepage = false;

  //untuk thumbnail
  const [thumbnail, setThumbnail] = useState<any>('');
  const [preview, setPreview] = useState();

  useEffect(() => {
    fetchApiMasterLocationDetail(id)
      .then(res => res.data)
      .then(data => {
        if (data) {
          console.log('data', data);

          setLocationName(data.location_name);
          if (data.activate_home) {
            // activateHomepage = true;
            setActiveHomepage(true);
          }

          setThumbnail(data.url_image);
          setPosition(Number(data.position));
          setLoading(false);
        }
      });
  }, [id]);

  useEffect(() => {
    if (!thumbnail) {
      setPreview(undefined);
      return;
    }

    if (isUrl(thumbnail)) {
      setPreview(thumbnail);
      return () => thumbnail;
    } else {
      const objectUrl: any = URL.createObjectURL(thumbnail);
      setPreview(objectUrl);
      // Cleanup
      return () => URL.revokeObjectURL(objectUrl);
    }
  }, [thumbnail]);

  const handleThumbnailChange = (e: any) => {
    if (!e.target.files || e.target.files.length === 0) {
      setThumbnail(undefined);
      return;
    }
    // Memilih file pertama
    setThumbnail(e.target.files[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    const data: ReqUpdateMasterLocationDTO = {
      id,
      // profile_image: thumbnail,
      location_name,
      activate_homepage,
      position,
    };

    try {
      const [submitForm]: [ResponseAPI<IMasterLocation>, any] =
        await Promise.all([
          putApiMasterLocation(data),
          uploadImages(
            [thumbnail],
            id,
            MediaReferenceType.MASTER_LOCATION,
            `${location_name.toLowerCase()}/${id.toString()}`
          ),
        ]);

      if (submitForm.error) {
        setLoading(false);
        setError('Submit Gagal ' + submitForm.error_data[0].message);
      } else {
        setLoading(false);
        router.push('/master-location');
      }
    } catch (error) {
      setLoading(false);
      setError('Tidak dapat terhubung ke server');
    }
  };

  return (
    <Spin spinning={loading} tip="Loading..." size="large">
      <ComponentCard title="Update Master Location">
        <Form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            {/* <div>
              <Label className="mb-4">Location Name</Label>
              <Input
                type="text"
                placeholder="location name"
                defaultValue={location_name}
                onChange={e => setLocationName(e.target.value)}
              />
            </div> */}

            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="mb-4">Location Name</Label>
                <Input
                  type="text"
                  placeholder="location name"
                  defaultValue={location_name}
                  onChange={e => setLocationName(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Position In Homepage</Label>
                <Input
                  type="number"
                  placeholder="position in homepage"
                  defaultValue={position}
                  onChange={e => setPosition(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="mb-5">
              <Label className="mb-5">Location Image</Label>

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

            <div className="col-span-full">
              <Label className="mb-5">Activate Homepage</Label>
              <div className="flex flex-wrap gap-6">
                <Radio
                  id="radio4"
                  name="Draft"
                  value=""
                  checked={!activate_homepage}
                  onChange={e => {
                    setActiveHomepage(false);
                  }}
                  label="Draft"
                />

                <Radio
                  id="radio5"
                  name="Active"
                  value=""
                  checked={activate_homepage}
                  onChange={e => {
                    setActiveHomepage(true);
                  }}
                  label="Active"
                />
              </div>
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
};

export default FormUpdateMasterLocation;
