'use client';

import '@ant-design/v5-patch-for-react-19';
import React, {useEffect, useMemo, useState} from 'react';
import {Spin} from 'antd';

import ButtonLocal from '@/components/atoms/ui/button/Button';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import Alert from '@/components/atoms/ui/alert/Alert';
import TablePDF from '@/components/templates/tables/TablePDF';
import {DownloadIcon} from '../../../../../../../public/icons';

import {IProperty, IUnit} from '@/lib/commons/interfaces';
import {
  fetchApiProperties,
  downloadPDFComparrisonNew,
} from '@/api/property.api';
import Select from '@/components/templates/form/Select';
import {locationsType} from '@/lib/commons/const';

interface DataType {
  key: React.Key;
  property_id: any;
  property_name: string;
  location: string;
  property_type: string[];
  slug?: string;
  units?: IUnit[];
}

const PdfComparisson = () => {
  const [properties, setProperties]: any = useState<IProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const PropsGeneral = useMemo(
    () => ({
      page: 1,
      limit: 1000,
      sort: 'property_id',
      order: 'asc',
    }),
    []
  );
  //get first data
  useEffect(() => {
    fetchApiProperties(PropsGeneral)
      .then(res => {
        if (res.data.length > 0) {
          const data: DataType[] = [];

          for (const [index, dt] of res.data.entries()) {
            data.push({
              key: index,
              property_id: dt.property_id,
              property_name: dt.name,
              location: dt.location,
              property_type: dt.property_type,
              slug: dt.slug,
              units: dt.units,
            });
          }

          setProperties(data);
          setLoading(false);
        }
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [PropsGeneral]);

  // const onFilterLocation = async (value: string) => {
  //   setLoading(true);
  //   try {
  //     const search = await fetchApiProperties({
  //       ...PropsGeneral,
  //       location: value,
  //     });

  //     if (search.data.length > 0) {
  //       const data: DataType[] = [];
  //       for (const [index, dt] of search.data.entries()) {
  //         data.push({
  //           key: index,
  //           property_id: dt.property_id,
  //           property_name: dt.name,
  //           location: dt.location,
  //           property_type: dt.property_type,
  //           slug: dt.slug,
  //           units: dt.units,
  //         });
  //       }
  //       setProperties(data);
  //       setLoading(false);
  //     } else {
  //       setProperties([]);
  //       setLoading(false);
  //     }
  //   } catch (err: any) {
  //     setError(err.message);
  //     setLoading(false);
  //   }
  // };

  const [location, setLocation] = useState<string>('');
  const [ids, setIds] = useState<number[]>([]);

  const handleDownloadComparisson = () => {
    console.log('ids', ids);

    setLoading(true);
    setError('');

    const body = {
      location: location,
      unit_id: ids,
    };
    console.log('bodyada');

    downloadPDFComparrisonNew(body)
      .then(res => {
        const blob = new Blob([res], {type: 'application/pdf'});

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.setAttribute(
          'download',
          // `Building Comparisson - ${location ?? 'JAP'}.pdf`
          `Building Comparisson - JAP.pdf`
        );
        document.body.appendChild(link);
        link.click();
        // link.remove();
        link.parentNode?.removeChild(link);
        window.URL.revokeObjectURL(url);
        setLoading(false);
      })
      .catch(err => {
        console.log('err', err.message);

        setLoading(false);
        setError(err.message);
      });
  };

  return (
    <div className="space-y-6">
      {error && (
        <>
          <Alert
            variant="error"
            title="Error Message"
            message={error}
            showLink={false}
          />
        </>
      )}

      <Alert
        variant="info"
        title="Panduan Download Comparison"
        message=""
        showLink={false}
      />

      <Spin spinning={loading} tip="Loading..." size="large">
        <ComponentCard title="PDF Comparisson">
          <div className="flex">
            <ButtonLocal
              variant="pdf"
              onClick={handleDownloadComparisson}
              size="sm"
              startIcon={<DownloadIcon />}
            >
              Download
            </ButtonLocal>

            {/* <Select
              options={locationsType}
              placeholder="Filter Location"
              onChange={onFilterLocation}
              className="dark:bg-dark-900 absolute right-7"
              widthFull={false}
            /> */}
          </div>

          <TablePDF
            properties={properties}
            property_ids={ids}
            setPropertyIds={setIds}
            location={setLocation}
          />
        </ComponentCard>
      </Spin>
    </div>
  );
};

export default PdfComparisson;
