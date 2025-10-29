'use client';

import '@ant-design/v5-patch-for-react-19';
import React, {useEffect, useMemo, useState} from 'react';
import {Spin} from 'antd';

import ButtonLocal from '@/components/atoms/ui/button/Button';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import Alert from '@/components/atoms/ui/alert/Alert';
import TablePDF from '@/components/templates/tables/TablePDF';
import {DownloadIcon, PDFIcon} from '../../../../../../../public/icons';

import {IProperty, IUnit} from '@/lib/commons/interfaces';
import {
  fetchApiProperties,
  downloadPDFDetailPropertyNew,
} from '@/api/property.api';

import TablePDFDetail from '@/components/templates/tables/TablePdfDetail';

interface DataType {
  key: React.Key;
  property_id: any;
  property_name: string;
  location: string;
  property_type: string[];
  slug?: string;
  units?: IUnit[];
}

type SelectedDownloadType = {
  property_id: string;
  unit_id: string[];
};

const PdfComparisson = () => {
  const [properties, setProperties]: any = useState<IProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const PropsGeneral = useMemo(
    () => ({
      page: 1,
      limit: 500,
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

  const onFilterLocation = async (value: string) => {
    setLoading(true);
    try {
      const search = await fetchApiProperties({
        ...PropsGeneral,
        location: value,
      });

      if (search.data.length > 0) {
        const data: DataType[] = [];
        for (const [index, dt] of search.data.entries()) {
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
      } else {
        setProperties([]);
        setLoading(false);
      }
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  const [selectedUnit, setSelectedUnit] = useState<Record<string, React.Key[]>>(
    {}
  );

  const handleDownloadDetail = () => {
    setLoading(true);
    setError('');

    const propertyDownload: any[] = Object.entries(selectedUnit).map(
      ([key, units]) => ({
        property_id: Number(key),
        unit_id: units,
      })
    );

    const bodyData = {
      location: location ?? '',
      properties_download: propertyDownload,
    };

    downloadPDFDetailPropertyNew(bodyData)
      .then((res:any) => {
        const blob = new Blob([res], {type: 'application/pdf'});
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        // link.setAttribute('download', `${slug}.pdf`);
        link.setAttribute('download', `property-detail.pdf`);
        document.body.appendChild(link);
        link.click();
        // link.remove();
        link.parentNode?.removeChild(link);
        window.URL.revokeObjectURL(url);
        setLoading(false);
      })
      .catch(err => {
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

      {/* <Alert
        variant="info"
        title="Panduan Download Detail"
        message=""
        showLink={false}
      /> */}

      <Spin spinning={loading} tip="Loading..." size="large">
        <ComponentCard title="PDF Comparisson">
          <div className="flex">
            <ButtonLocal
              variant="pdf"
              onClick={handleDownloadDetail}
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

          <TablePDFDetail
            properties={properties}
            setSelectedUnit={setSelectedUnit}
            selectUnit={selectedUnit}
            // selectedDownload={selectedDownload}
            // setSelectedDownload={{setSelectedDownload}}
            // location={setLocation}
          />
        </ComponentCard>
      </Spin>
    </div>
  );
};

export default PdfComparisson;
