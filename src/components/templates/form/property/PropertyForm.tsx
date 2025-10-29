'use client';

import React, {FormEvent, useEffect, useState} from 'react';
import {redirect, useRouter} from 'next/navigation';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import '@ant-design/v5-patch-for-react-19';
import {PlusOutlined} from '@ant-design/icons';
import {Image, Upload, Spin, notification, message} from 'antd';
import type {GetProp, UploadFile, UploadProps} from 'antd';
import {Paper, Researcher} from 'yoastseo';

import ComponentCard from '../../../atoms/common/ComponentCard';
import Button from '../../../atoms/ui/button/Button';
import Form from '../Form';
import Input from '../input/InputField';
import Label from '../Label';
import Radio from '../input/Radio';
import Alert from '@/components/atoms/ui/alert/Alert';

import {
  PropertyStatusEnum,
  PropertyTypeEnum,
  StatusPublishEnum,
} from '@/lib/commons/enums';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

import {
  ReqCreatePropertyDTO,
  ReqUpdatePropertyDTO,
} from '@/lib/commons/dto/request/property.dto';
import {
  fetchApiPropertyDetail,
  postApiProperty,
  putApiProperty,
} from '@/api/property.api';
import {IProperty} from '@/lib/commons/interfaces';

import Select from '../Select';
import {
  locationsType,
  propertiesStatus,
  propertiesType,
} from '@/lib/commons/const/property.const';
import Checkbox from '../input/Checkbox';
import {booleanOptions} from '@/lib/commons/const/global.const';
import {uploadImages, uploadImagesAntd} from '@/api/media.api';
import {MediaReferenceType} from '@/lib/commons/enums/media.enum';
import {analyzeSeoText} from '@/lib/helper/seo-analyzer';
import {isUrl} from '@/lib/helper';
import {generateSlug} from '@/lib/helper/generate-slug';

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

const FormProperty: React.FC<any> = ({property_id}) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();

  //untuk thumbnail
  const [thumbnail, setThumbnail] = useState();
  const [preview, setPreview] = useState();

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

  const [name, setName] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [location, setLocation] = useState<any>();
  const [koordinat_map, setKoordinatMap] = useState<string>('');
  // const [property_type, setPropertyType] = useState<
  //   PropertyTypeEnum | string
  // >();
  const [property_status, setPropertyStatus] = useState<
    PropertyStatusEnum | string | undefined
  >();

  const [completion, setCompletion] = useState<string>();
  const [youtube, setYoutube] = useState<string>('');
  //price
  const [phoneDeposit, setPhoneDeposit] = useState<string>();
  const [bookingDeposit, setBookingDeposit] = useState<string>();
  const [securityDeposit, setSecurityDeposit] = useState<string>();
  const [otElectric, setOtElectric] = useState<string>();
  const [otLighting, setOtLighting] = useState<string>();
  const [otAc, setOtAc] = useState<string>();
  const [ground_floor_sqm, setGroundFloorSqm] = useState<number | any>();
  const [rent_price_average, setRentPriceAverage] = useState<number | any>();
  const [scPrice, setScPrice] = useState<number | any>();
  const [scInfo, setScInfo] = useState<string>();
  const [parkReservedCar, setParkReservedCar] = useState<string>();
  const [parkReservedMotor, setParkReservedMotor] = useState<string>();
  const [parkUnreservedCar, setParkUnreservedCar] = useState<string>();
  const [parkUnreservedMotor, setParkUnreservedMotor] = useState<string>();
  //spesification
  const [propertySize, setPropertySize] = useState<number | any>();
  const [officeHoursWeekday, setOfficeHoursWeekday] = useState<string>();
  const [officeHoursWeekend, setOfficeHoursWeekend] = useState<string>();

  const [totalFloor, setTotalFloor] = useState<number | any>();
  const [sizeFloor, setSizeFloor] = useState<string | any>();
  const [internet, setInternet] = useState<string>();
  const [nearbyBus, setNearbyBus] = useState<string>();
  const [nearbyHospital, setNearbyHospital] = useState<string>();
  const [nearbyPolice, setNearbyPolice] = useState<string>();
  const [nearbyMall, setNearbyMall] = useState<string>();
  const [statusPublish, setStatusPublish] = useState(StatusPublishEnum.DRAFT);

  const [telecomFIber, setTelecomFiber] = useState<boolean>();
  const [telecomIsp, setTelecomIsp] = useState<boolean>();
  const [telecomWifi, setTelecomWifi] = useState<boolean>();
  const [fireSafetyHeat, setFireSafetyHeat] = useState<boolean>();
  const [fireSafetySmoke, setFireSafetySmoke] = useState<boolean>();
  const [fireSafetySprinkle, setFireSafetySprinkle] = useState<boolean>();

  const [termMinimumLease, setTermMinimumLease] = useState<string>();
  const [termPayment, setTermPayment] = useState<string>();
  const [otherInfoAcSystem, setOtherInfoAcSystem] = useState<string>();
  const [otherInfoAcZoning, setOtherInfoAcZoning] = useState<string>();
  const [otherInfoElectricty, setOtherInfoElectricty] = useState<string>();
  const [otherInfoLoading, setOtherInfoLoading] = useState<string>();
  const [otherInfoPowerUnit, setOtherInfoPowerUnit] = useState<string>();

  const [acInfo, setAcInfo] = useState('');
  const [electricityInfo, setElectrictyInfo] = useState('');
  const [lightingInfo, setLightingInfo] = useState('');

  //for option amenities
  const [ac, setAc] = useState(false);
  const [atm, setAtm] = useState(false);
  const [foodcurt, setFoodcurt] = useState(false);
  const [minimarket, setMinimarket] = useState(false);
  const [restaurant, setRestaurant] = useState(false);
  const [coffeShop, setCoffeChop] = useState(false);

  //for option propertyType
  const [typeOffice, setTypeOffice] = useState(false);
  const [typeServicedOffice, setTypeServicedOffice] = useState(false);
  const [typeVirtualOffice, setTypeVirtualOffice] = useState(false);
  const [typeCoworkingSpace, setTypeCoworkingSpace] = useState(false);
  const [typeRetail, setTypeRetail] = useState(false);
  const [typeResidential, setTypeResidential] = useState(false);

  const [kataKunci, setKataKunci] = useState('');
  const [analysisResults, setAnalysisResults] = useState<any>({});

  //handle get data if form updated
  //get first data
  useEffect(() => {
    if (property_id !== 0) {
      fetchApiPropertyDetail(property_id)
        .then(res => res.data)
        .then(data => {
          if (data.images.length > 0) {
            const initialFiles: any = data.images.map((media, index) => {
              return {
                media_id: media.media_id,
                uid: `existing-${index}`,
                name: `image-${index}`,
                url: media.full_url,
                status: 'done',
              };
            });

            setFileList(initialFiles);
          }

          if (data.thumbnail) {
            setThumbnail(data.thumbnail);
          }

          setName(data.name);
          setDescription(data.description);
          setAddress(data.address);
          setKoordinatMap(data.koordinat_map);
          setLocation(data.location);
          // setPropertyType(data.property_type);
          setYoutube(data.url_youtube);

          setPhoneDeposit(data.price.phone_deposit);
          setBookingDeposit(data.price.booking_deposit);
          setSecurityDeposit(data.price.booking_deposit);

          setOtElectric(data.price.overtime.electricity);
          setOtLighting(data.price.overtime.lighting);
          setOtAc(data.price.overtime.ac);
          setGroundFloorSqm(data.price.ground_floor);
          setRentPriceAverage(data.price.rent_average);
          setScPrice(data.price.service_charge.price);
          setScInfo(data.price.service_charge.info);
          setParkReservedCar(data.price.parking_charge.reserved.car);
          setParkReservedMotor(data.price.parking_charge.reserved.motorcycle);
          setParkUnreservedCar(data.price.parking_charge.unreserved.car);
          setParkUnreservedMotor(
            data.price.parking_charge.unreserved.motorcycle
          );
          setPropertySize(data.spesification.property_size);
          setCompletion(data.completion);
          setOfficeHoursWeekday(data.spesification.office_hours_weekday);
          setOfficeHoursWeekend(data.spesification.office_hours_weekend);
          setTotalFloor(data.spesification.total_floor);
          setSizeFloor(data.spesification.size_floor);
          setInternet(data.spesification.provider_internet);
          setNearbyBus(data.nearby.bus_station);
          setNearbyHospital(data.nearby.hospital);
          setNearbyMall(data.nearby.mall);
          setNearbyPolice(data.nearby.police);
          setStatusPublish(data.status_publish);
          setTelecomFiber(data.telecommunication.fiber_optic);
          setTelecomWifi(data.telecommunication.wifi);
          setTelecomIsp(data.telecommunication.isp);

          setFireSafetyHeat(data.fire_safety.heat_detector);
          setFireSafetySmoke(data.fire_safety.smoke_detector);
          setFireSafetySprinkle(data.fire_safety.sprinkle);

          setTermMinimumLease(data.terms.minium_lease);
          setTermPayment(data.terms.payment);

          setOtherInfoAcSystem(data.other_info.ac_system);
          setOtherInfoAcZoning(data.other_info.ac_zoning);
          setOtherInfoElectricty(data.other_info.electricity);
          setOtherInfoLoading(data.other_info.loading_capacity);
          setOtherInfoPowerUnit(data.other_info.power_unit);

          setLightingInfo(data.lighting_info);
          setAcInfo(data.ac_info);
          setElectrictyInfo(data.electricity_info);
          setKataKunci(data.seo_key);
          const foundAmAc = data.amenities.find(a => a === 'A/C & Heating');
          const foundAmAtm = data.amenities.find(
            a => a === 'Bank & ATM Centre'
          );
          const foundAmFoodcurt = data.amenities.find(a => a === 'Foodcurt');
          const foundAmMinimarket = data.amenities.find(
            a => a === 'Minimarket'
          );
          const foundAmRestaurant = data.amenities.find(
            a => a === 'Restaurants'
          );
          const foundAmCoffe = data.amenities.find(a => a === 'Coffee Shop');

          if (foundAmAc) setAc(true);
          if (foundAmAtm) setAtm(true);
          if (foundAmFoodcurt) setFoodcurt(true);
          if (foundAmMinimarket) setMinimarket(true);
          if (foundAmRestaurant) setRestaurant(true);
          if (foundAmCoffe) setCoffeChop(true);

          const foundTypeOffice = data.property_type.find(
            a => a === PropertyTypeEnum.OFFICE
          );
          const foundTypeServicedOffice = data.property_type.find(
            a => a === PropertyTypeEnum.SERVICED_OFFICED
          );
          const foundTypeCowork = data.property_type.find(
            a => a === PropertyTypeEnum.COWORKING
          );
          const foundTypeVirtualOffice = data.property_type.find(
            a => a === PropertyTypeEnum.VIRTUAL_OFFICE
          );
          const foundTypeRetail = data.property_type.find(
            a => a === PropertyTypeEnum.RETAIL
          );
          const foundTypeResidential = data.property_type.find(
            a => a === PropertyTypeEnum.RESIDENTIAL
          );

          if (foundTypeOffice) setTypeOffice(true);
          if (foundTypeServicedOffice) setTypeServicedOffice(true);
          if (foundTypeCowork) setTypeCoworkingSpace(true);
          if (foundTypeVirtualOffice) setTypeVirtualOffice(true);
          if (foundTypeRetail) setTypeRetail(true);
          if (foundTypeResidential) setTypeResidential(true);
        });
    }
  }, [property_id]);

  const validateForm = () => {
    const newErrors: string[] = [];

    if (!name.trim() || name.trim().length < 5) {
      newErrors.push(
        'Nama Properti harus diisi dan minimal 5 karakter untuk SEO'
      );
    }

    if (!description.trim() || description.trim().length < 300) {
      newErrors.push(
        'Deskripsi harus diisi dan minimal 100 karakter untuk SEO'
      );
    }

    if (!address.trim() || address.trim() === '') {
      newErrors.push('Alamat harus diisi untuk mendukung local SEO');
    }

    if (fileList.length === 0) {
      newErrors.push('Setidaknya satu gambar harus diunggah untuk SEO');
    }

    if (!location.trim() || location.trim() === '') {
      newErrors.push('location wajib di isi');
    }

    return newErrors;
  };

  const handleChangeKataKunci = e => {
    const analyzeText = analyzeSeoText(description, e.target.value);
    console.log('anal keyword', analyzeText);

    const paper = new Paper(description, {
      keyword: e.target.value,
    });
    console.log('seo yoast kata kunci', paper);

    setAnalysisResults(analyzeText);
    setKataKunci(e.target.value);
  };

  const handleChangeDescription = (value: string) => {
    const analyzeText = analyzeSeoText(value, kataKunci);
    setAnalysisResults(analyzeText);
    setDescription(value);
    console.log('anal', analyzeText);
    const paper = new Paper(value, {
      keyword: kataKunci,
    });
    console.log('seo yoast', paper);
    const plainText = getPlainText(value);
    if (plainText.length < 200) {
      setError('Teks harus minimal 200 karakter.');
    } else {
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validate = validateForm();

    if (validate && validate.length > 0) {
      setError(validate[0]);
    } else {
      setLoading(true);

      const amenities: string[] = [];

      if (ac) {
        amenities.push('A/C & Heating');
      }

      if (atm) {
        amenities.push('Bank & ATM Centre');
      }

      if (foodcurt) {
        amenities.push('Foodcurt');
      }

      if (minimarket) {
        amenities.push('Minimarket');
      }

      if (restaurant) {
        amenities.push('Restaurants');
      }

      if (coffeShop) {
        amenities.push('Coffee Shop');
      }

      const propertyType: PropertyTypeEnum[] = [];

      if (typeOffice) {
        propertyType.push(PropertyTypeEnum.OFFICE);
      }

      if (typeServicedOffice) {
        propertyType.push(PropertyTypeEnum.SERVICED_OFFICED);
      }

      if (typeCoworkingSpace) {
        propertyType.push(PropertyTypeEnum.COWORKING);
      }

      if (typeVirtualOffice) {
        propertyType.push(PropertyTypeEnum.VIRTUAL_OFFICE);
      }

      if (typeRetail) {
        propertyType.push(PropertyTypeEnum.RETAIL);
      }

      if (typeResidential) {
        propertyType.push(PropertyTypeEnum.RESIDENTIAL);
      }

      if (property_id === 0 || property_id === '0') {
        //create data

        const createData: ReqCreatePropertyDTO = {
          name,
          description,
          address,
          location,
          koordinat_map,
          property_type: propertyType,
          completion,
          amenities,
          status_publish: statusPublish,
          url_youtube: youtube,
          price: {
            phone_deposit: phoneDeposit,
            booking_deposit: bookingDeposit,
            security_deposit: securityDeposit,
            overtime: {
              electricity: otElectric,
              lighting: otLighting,
              ac: otAc,
            },
            ground_floor: ground_floor_sqm,
            rent_average: rent_price_average,
            service_charge: {
              price: scPrice,
              info: scInfo,
            },
            parking_charge: {
              reserved: {
                car: parkReservedCar,
                motorcycle: parkReservedMotor,
              },
              unreserved: {
                car: parkUnreservedCar,
                motorcycle: parkUnreservedMotor,
              },
            },
          },
          spesification: {
            property_size: propertySize,
            office_hours_weekday: officeHoursWeekday,
            office_hours_weekend: officeHoursWeekend,
            total_floor: totalFloor,
            size_floor: sizeFloor,
            provider_internet: internet,
          },
          nearby: {
            bus_station: nearbyBus,
            hospital: nearbyHospital,
            police: nearbyPolice,
            mall: nearbyMall,
          },
          telecommunication: {
            fiber_optic: telecomFIber,
            isp: telecomIsp,
            wifi: telecomWifi,
          },
          fire_safety: {
            heat_detector: fireSafetyHeat,
            smoke_detector: fireSafetySmoke,
            sprinkle: fireSafetySprinkle,
          },
          terms: {
            minium_lease: termMinimumLease,
            payment: termPayment,
          },
          other_info: {
            ac_system: otherInfoAcSystem,
            ac_zoning: otherInfoAcZoning,
            electricity: otherInfoElectricty,
            power_unit: otherInfoPowerUnit,
            loading_capacity: otherInfoLoading,
          },

          ac_info: acInfo,
          electricity_info: electricityInfo,
          lighting_info: lightingInfo,
          seo_key: kataKunci,
        };

        try {
          const uploadThumbnail = await uploadImages(
            [thumbnail],
            0,
            MediaReferenceType.PROPERTY_THUMBNAIL,
            `${createData.location.toLowerCase()}/${generateSlug(
              createData.name
            )}`
          );
          console.log('thumb', uploadThumbnail);

          if (uploadThumbnail.data.length > 0) {
            Object.assign(createData, {
              thumbnail: uploadThumbnail.data[0].full_url,
            });
          }

          const sendData: ResponseAPI<IProperty> = await postApiProperty(
            createData
          );

          if (sendData.error) {
            setLoading(false);
            setError('Submit Gagal ' + sendData.error_data[0].message);
            notification.error({
              placement: 'bottomLeft',
              message: 'Error Submit',
              description: 'Submit Gagal ' + sendData.error_data[0].message,
            });
          } else {
            await uploadImagesAntd(
              fileList,
              sendData.data.property_id,
              MediaReferenceType.PROPERTY,
              `${sendData.data.location.toLowerCase()}/${sendData.data.slug}`
            );

            redirect('form/property/' + sendData.data.property_id);
          }
        } catch (error) {
          setLoading(false);
          // setError('Tidak dapat terhubung ke server');
          notification.error({
            placement: 'bottomLeft',
            message: 'Error Submit',
            description: 'Tidak dapat terhubung ke server',
          });
        }
      } else {
        const updateData: ReqUpdatePropertyDTO = {
          property_id,
          name,
          description,
          address,
          location,
          koordinat_map,
          property_type: propertyType,
          status_publish: statusPublish,
          url_youtube: youtube,
          price: {
            phone_deposit: phoneDeposit,
            booking_deposit: bookingDeposit,
            security_deposit: securityDeposit,
            overtime: {
              electricity: otElectric,
              lighting: otLighting,
              ac: otAc,
            },
            ground_floor: ground_floor_sqm,
            rent_average: rent_price_average,
            service_charge: {
              price: scPrice,
              info: scInfo,
            },
            parking_charge: {
              reserved: {
                car: parkReservedCar,
                motorcycle: parkReservedMotor,
              },
              unreserved: {
                car: parkUnreservedCar,
                motorcycle: parkUnreservedMotor,
              },
            },
          },
          spesification: {
            property_size: propertySize,
            office_hours_weekday: officeHoursWeekday,
            office_hours_weekend: officeHoursWeekend,

            total_floor: totalFloor,
            size_floor: sizeFloor,
            provider_internet: internet,
          },
          nearby: {
            bus_station: nearbyBus,
            hospital: nearbyHospital,
            police: nearbyPolice,
            mall: nearbyMall,
          },
          telecommunication: {
            fiber_optic: telecomFIber,
            isp: telecomIsp,
            wifi: telecomWifi,
          },
          fire_safety: {
            heat_detector: fireSafetyHeat,
            smoke_detector: fireSafetySmoke,
            sprinkle: fireSafetySprinkle,
          },
          terms: {
            minium_lease: termMinimumLease,
            payment: termPayment,
          },
          other_info: {
            ac_system: otherInfoAcSystem,
            ac_zoning: otherInfoAcZoning,
            electricity: otherInfoElectricty,
            power_unit: otherInfoPowerUnit,
            loading_capacity: otherInfoLoading,
          },
          ac_info: acInfo,
          electricity_info: electricityInfo,
          lighting_info: lightingInfo,
          seo_key: kataKunci,
        };

        try {
          const uploadThumbnail = await uploadImages(
            [thumbnail],
            updateData.property_id,
            MediaReferenceType.PROPERTY_THUMBNAIL,
            `${updateData.location.toLowerCase()}/${updateData.property_id.toString()}`
          );

          if (uploadThumbnail.data.length > 0) {
            Object.assign(updateData, {
              thumbnail: uploadThumbnail.data[0].full_url,
            });
          }

          const sendData: ResponseAPI<IProperty> = await putApiProperty(
            updateData
          );

          if (sendData.error) {
            setLoading(false);
            setError('Submit Gagal ' + sendData.error_data[0].message);
            notification.error({
              placement: 'bottomLeft',
              message: 'Error Submit',
              description: 'Submit Gagal ' + sendData.error_data[0].message,
            });
          } else {
            console.log('berhasil dan lanjut upload image update data');
            console.log('file list', fileList);
            await uploadImagesAntd(
              fileList,
              sendData.data.property_id,
              MediaReferenceType.PROPERTY,
              `${sendData.data.location.toLowerCase()}/${sendData.data.slug}`
            );

            setLoading(false);
            notification.success({
              placement: 'bottomLeft',
              message: 'Submit Succes',
              description: 'Data Berhasil Di Update',
            });
            router.refresh();
            // redirect('form/property/' + sendData.data.property_id);
          }
        } catch (error: any) {
          console.log('error', error);

          setLoading(false);
          notification.error({
            placement: 'bottomLeft',
            message: 'Error Submit',
            description: error.message,
          });
        }
      }
    }
  };

  // Fungsi untuk menghapus tag HTML dan mendapatkan teks murni
  const getPlainText = html => {
    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent || div.innerText || '';
  };

  return (
    <Spin spinning={loading} tip="Loading..." size="large">
      <ComponentCard title="Upsert Property">
        <Form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-4 p-3">
              <Alert
                variant="error"
                title="Form Validate"
                message={error}
                showLink={false}
              />
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="mb-4">Property Name*</Label>
                <Input
                  type="text"
                  placeholder="Name"
                  defaultValue={name}
                  required={true}
                  error={!name && true}
                  onChange={e => {
                    setName(e.target.value);
                  }}
                />
                {!name && (
                  <p style={{color: 'red'}}>Property Name Wajib Diisi</p>
                )}
              </div>

              <div>
                <Label className="mb-4">PropertyStatus*</Label>
                <Select
                  options={propertiesStatus}
                  placeholder={property_status ?? 'Select an option'}
                  onChange={e => setPropertyStatus(e.valueOf())}
                  className="dark:bg-dark-900"
                />
              </div>
            </div>
            {/*  */}
            <div>
              <Label className="mb-4">Description*</Label>
              <ReactQuill
                theme="snow"
                value={description}
                onChange={handleChangeDescription}
              />
              {error && <p style={{color: 'red'}}>{error}</p>}
            </div>
            <div className="grid grid-cols-2 gap-6 mt-5">
              <div>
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
            </div>

            <Label className="mt-5">Amenities</Label>
            <div className="flex items-center gap-4 mt-1">
              <div className="flex items-center gap-3">
                <Checkbox checked={ac} onChange={setAc} label="AC & Heating" />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={atm}
                  onChange={setAtm}
                  label="Bank & ATM Centre"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={foodcurt}
                  onChange={setFoodcurt}
                  label="Foodcourt"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={minimarket}
                  onChange={setMinimarket}
                  label="Minimarket"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={restaurant}
                  onChange={setRestaurant}
                  label="Restaurant"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={coffeShop}
                  onChange={setCoffeChop}
                  label="Coffee Shop"
                />
              </div>
            </div>

            <Label className="mt-5">Property Type</Label>
            <div className="flex items-center gap-4 mt-1">
              <div className="flex items-center gap-3">
                <Checkbox
                  checked={typeOffice}
                  onChange={setTypeOffice}
                  label="Office"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={typeServicedOffice}
                  onChange={setTypeServicedOffice}
                  label="Serviced Ofice"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={typeVirtualOffice}
                  onChange={setTypeVirtualOffice}
                  label="Virtual Office"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={typeCoworkingSpace}
                  onChange={setTypeCoworkingSpace}
                  label="Coworking Space"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={typeRetail}
                  onChange={setTypeRetail}
                  label="Retail"
                />
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={typeResidential}
                  onChange={setTypeResidential}
                  label="Residential"
                />
              </div>
            </div>

            {/* Price */}
            <h2
              className="mt-5 text-xl font-semibold text-gray-800 dark:text-white/90 mb-1.5 block"
              x-text="pageName"
            >
              Price
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label className="mb-4">Rent Price Average</Label>
                <Input
                  type="number"
                  placeholder="Only Number"
                  defaultValue={rent_price_average}
                  onChange={e => setRentPriceAverage(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Booking Deposit</Label>
                <Input
                  type="number"
                  placeholder="Only Number (auto currency)"
                  defaultValue={bookingDeposit}
                  onChange={e => setBookingDeposit(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Phone Deposit</Label>
                <Input
                  type="text"
                  placeholder=""
                  defaultValue={phoneDeposit}
                  onChange={e => setPhoneDeposit(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Security Deposit</Label>
                <Input
                  type="number"
                  placeholder="Only Number (auto currency)"
                  defaultValue={securityDeposit}
                  onChange={e => setSecurityDeposit(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Overtime Electricity</Label>
                <Input
                  type="text"
                  placeholder="text"
                  defaultValue={otElectric}
                  onChange={e => setOtElectric(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Overtime Lighting</Label>
                <Input
                  type="text"
                  placeholder="text"
                  defaultValue={otLighting}
                  onChange={e => setOtLighting(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Overtime Ac</Label>
                <Input
                  type="text"
                  placeholder="text"
                  defaultValue={otAc}
                  onChange={e => setOtAc(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Ground Floor SQM</Label>
                <Input
                  type="number"
                  placeholder="Only Number"
                  defaultValue={ground_floor_sqm}
                  onChange={e => setGroundFloorSqm(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Service Charge Price</Label>
                <Input
                  type="number"
                  placeholder="Only Number"
                  defaultValue={scPrice}
                  onChange={e => setScPrice(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Service Charge Info</Label>
                <Input
                  type="text"
                  placeholder="text"
                  defaultValue={scInfo}
                  onChange={e => setScInfo(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Parking Reserved Car</Label>
                <Input
                  type="text"
                  placeholder="Only Number"
                  defaultValue={parkReservedCar}
                  onChange={e => setParkReservedCar(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Parking Reserved Motor</Label>
                <Input
                  type="text"
                  placeholder="Only Number"
                  defaultValue={parkReservedMotor}
                  onChange={e => setParkReservedMotor(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Parking Unreserved Car</Label>
                <Input
                  type="text"
                  placeholder="Only Number"
                  defaultValue={parkUnreservedCar}
                  onChange={e => setParkUnreservedCar(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Parking Unreserved Motor</Label>
                <Input
                  type="text"
                  placeholder="Only Number"
                  defaultValue={parkUnreservedMotor}
                  onChange={e => setParkUnreservedMotor(e.target.value)}
                />
              </div>
            </div>

            {/* spec */}
            <h2
              className="mt-5 text-xl font-semibold text-gray-800 dark:text-white/90 mb-1.5 block"
              x-text="pageName"
            >
              Spesification
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label className="mb-4">Property Size</Label>
                <Input
                  type="text"
                  placeholder="property size"
                  defaultValue={propertySize}
                  onChange={e => setPropertySize(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">total Floor</Label>
                <Input
                  type="number"
                  placeholder="total floor"
                  defaultValue={totalFloor}
                  onChange={e => setTotalFloor(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Size Floor</Label>
                <Input
                  type="text"
                  placeholder="size floor"
                  defaultValue={sizeFloor}
                  onChange={e => setSizeFloor(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Office Hour Weekday</Label>
                <Input
                  type="text"
                  placeholder="office hour weekday"
                  defaultValue={officeHoursWeekday}
                  onChange={e => setOfficeHoursWeekday(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Office Hour Weekends</Label>
                <Input
                  type="text"
                  placeholder="office hour weekend"
                  defaultValue={officeHoursWeekend}
                  onChange={e => setOfficeHoursWeekend(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Provider Internet</Label>
                <Input
                  type="text"
                  placeholder="provider internet"
                  defaultValue={internet}
                  onChange={e => setInternet(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Completion</Label>
                <Input
                  type="number"
                  placeholder="Only Number"
                  defaultValue={completion}
                  onChange={e => setCompletion(e.target.value)}
                />
              </div>
            </div>

            <h2
              className="mt-5 text-xl font-semibold text-gray-800 dark:text-white/90 mb-1.5 block"
              x-text="pageName"
            >
              Info For Detail PDF
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* area other info */}
              <div>
                <Label className="mb-4">Loading Capacity</Label>
                <Input
                  type="text"
                  placeholder="Loading Capacity"
                  defaultValue={otherInfoLoading}
                  onChange={e => setOtherInfoLoading(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Ac System</Label>
                <Input
                  type="text"
                  placeholder="Ac System"
                  defaultValue={otherInfoAcSystem}
                  onChange={e => setOtherInfoAcSystem(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Ac Zoning</Label>
                <Input
                  type="text"
                  placeholder="Ac Zoning"
                  defaultValue={otherInfoAcZoning}
                  onChange={e => setOtherInfoAcZoning(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Electricty</Label>
                <Input
                  type="text"
                  placeholder="Electricty Info"
                  defaultValue={otherInfoElectricty}
                  onChange={e => setOtherInfoElectricty(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Power Unit (KVA)</Label>
                <Input
                  type="text"
                  placeholder="Power Unit"
                  defaultValue={otherInfoPowerUnit}
                  onChange={e => setOtherInfoPowerUnit(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Minimum Lease Term</Label>
                <Input
                  type="text"
                  placeholder="Minimum Lease Term"
                  defaultValue={termMinimumLease}
                  onChange={e => setTermMinimumLease(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Payment Term</Label>
                <Input
                  type="text"
                  placeholder="Payment Term"
                  defaultValue={termPayment}
                  onChange={e => setTermPayment(e.target.value)}
                />
              </div>

              {/* info telecom */}

              <div>
                <Label className="mb-4">Telecommunication Fiber</Label>
                <Select
                  options={booleanOptions}
                  placeholder={telecomFIber ? 'Yes' : 'No'}
                  onChange={e =>
                    setTelecomFiber(e.valueOf() === 'Yes' ? true : false)
                  }
                  className="dark:bg-dark-900"
                />
              </div>

              <div>
                <Label className="mb-4">Telecommunication ISP</Label>
                <Select
                  options={booleanOptions}
                  placeholder={telecomIsp ? 'Yes' : 'No'}
                  onChange={e =>
                    setTelecomIsp(e.valueOf() === 'Yes' ? true : false)
                  }
                  className="dark:bg-dark-900"
                />
              </div>

              <div>
                <Label className="mb-4">Telecommunication Wifi</Label>
                <Select
                  options={booleanOptions}
                  placeholder={telecomWifi ? 'Yes' : 'No'}
                  onChange={e =>
                    setTelecomWifi(e.valueOf() === 'Yes' ? true : false)
                  }
                  className="dark:bg-dark-900"
                />
              </div>

              <div>
                <Label className="mb-4">Fire Safety Heat Detector</Label>
                <Select
                  options={booleanOptions}
                  placeholder={fireSafetyHeat ? 'Yes' : 'No'}
                  onChange={e =>
                    setFireSafetyHeat(e.valueOf() === 'Yes' ? true : false)
                  }
                  className="dark:bg-dark-900"
                />
              </div>

              <div>
                <Label className="mb-4">Fire Safety Smoke Detector</Label>
                <Select
                  options={booleanOptions}
                  placeholder={fireSafetySmoke ? 'Yes' : 'No'}
                  onChange={e =>
                    setFireSafetySmoke(e.valueOf() === 'Yes' ? true : false)
                  }
                  className="dark:bg-dark-900"
                />
              </div>

              <div>
                <Label className="mb-4">Fire Safety Sprinkle</Label>
                <Select
                  options={booleanOptions}
                  placeholder={fireSafetySprinkle ? 'Yes' : 'No'}
                  onChange={e =>
                    setFireSafetySprinkle(e.valueOf() === 'Yes' ? true : false)
                  }
                  className="dark:bg-dark-900"
                />
              </div>
            </div>

            {/* info */}
            <h2
              className="mt-5 text-xl font-semibold text-gray-800 dark:text-white/90 mb-1.5 block"
              x-text="pageName"
            >
              Info For Comparisson
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label className="mb-4">Ac Info</Label>
                <Input
                  type="text"
                  placeholder="ac info"
                  defaultValue={acInfo}
                  onChange={e => setAcInfo(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Electricity Info</Label>
                <Input
                  type="text"
                  placeholder="electricty info"
                  defaultValue={electricityInfo}
                  onChange={e => setElectrictyInfo(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Lighting Info</Label>
                <Input
                  type="text"
                  placeholder="lighting info"
                  defaultValue={lightingInfo}
                  onChange={e => setLightingInfo(e.target.value)}
                />
              </div>
            </div>
            {/* nearby */}
            <h2
              className="mt-5 text-xl font-semibold text-gray-800 dark:text-white/90 mb-1.5 block"
              x-text="pageName"
            >
              Nearby
            </h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label className="mb-4">Bus Station</Label>
                <Input
                  type="text"
                  placeholder="bus station"
                  defaultValue={nearbyBus}
                  onChange={e => setNearbyBus(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Police</Label>
                <Input
                  type="text"
                  placeholder="police"
                  defaultValue={nearbyPolice}
                  onChange={e => setNearbyPolice(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Hospital</Label>
                <Input
                  type="text"
                  placeholder="Hospital"
                  defaultValue={nearbyHospital}
                  onChange={e => setNearbyHospital(e.target.value)}
                />
              </div>

              <div>
                <Label className="mb-4">Mall</Label>
                <Input
                  type="text"
                  placeholder="mall"
                  defaultValue={nearbyMall}
                  onChange={e => setNearbyMall(e.target.value)}
                />
              </div>
            </div>

            {/* Url Youtube */}
            <h2
              className="mt-5 text-xl font-semibold text-gray-800 dark:text-white/90 mb-1.5 block"
              x-text="pageName"
            >
              Media
            </h2>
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

            <Label className="mt-5">Image Property (5 file)</Label>
            <div>
              <Upload
                listType="picture-card"
                fileList={fileList}
                onPreview={handlePreview}
                onChange={handleChange}
                beforeUpload={file => {
                  console.log('filee', file);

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

            <Label className="mt-5">Address Detail</Label>
            <div className="col-span-full">
              <Label className="mb-4">Select Locations*</Label>
              <Select
                options={locationsType}
                placeholder={location ?? 'Select Location'}
                // defaultValue=''
                onChange={e => {
                  setLocation(e.valueOf());
                }}
                className="dark:bg-dark-900"
              />
            </div>

            <div>
              <Label className="mb-3">Full Address*</Label>
              <Input
                type="text"
                placeholder="Address"
                defaultValue={address}
                onChange={e => setAddress(e.target.value)}
                error={!address && true}
              />
              {!address && <p style={{color: 'red'}}>Address Wajib Diisi</p>}
            </div>

            <div className="dash-input-wrapper mb-25">
              <Label className="mb-4">Map Location*</Label>
              <div className="position-relative mb-8">
                <Input
                  type="text"
                  placeholder="koordinat map"
                  defaultValue={koordinat_map}
                  onChange={e => setKoordinatMap(e.target.value)}
                />
              </div>

              <div className="flex justify-center items-center">
                <iframe
                  width="80%"
                  height="400"
                  style={{border: 0}}
                  loading="lazy"
                  allowFullScreen
                  src={`https://maps.google.com/maps?hl=en&q=${koordinat_map}&t=&z=12&ie=UTF8&iwloc=B&output=embed`}
                ></iframe>
              </div>
            </div>

            <div>
              <Label className="mb-3">Kata Kunci SEO</Label>
              <Input
                type="text"
                placeholder="Kata Kunci"
                defaultValue={kataKunci}
                onChange={handleChangeKataKunci}
                // error={!address && true}
              />
              {/* {!address && <p style={{color: 'red'}}>Address Wajib Diisi</p>} */}
            </div>
            {/* buat check */}

            <div>
              <Label className="mb-3">SEO Info</Label>

              {/* {!address && <p style={{color: 'red'}}>Address Wajib Diisi</p>} */}
            </div>

            {error && (
              <div className="mb-2 p-3">
                <Alert
                  variant="error"
                  title="Form Validate"
                  message={error}
                  showLink={false}
                />
              </div>
            )}

            <div className="col-span-full mt-10 mb-30">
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

export default FormProperty;
