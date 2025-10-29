'use client';

import React, {useEffect, useState, FormEvent, useRef} from 'react';
import {useRouter, useParams, redirect} from 'next/navigation';
import type {InputNumberProps} from 'antd';
import {InputNumber} from 'antd';

import ComponentCard from '@/components/atoms/common/ComponentCard';
import Pagination from '@/components/templates/tables/Pagination';
import TableProperty from '@/components/templates/tables/TableProperties';
import Button from '@/components/atoms/ui/button/Button';
import SearchInput from '@/components/templates/form/input/SearchInput';
import Select from '@/components/templates/form/Select';

import {PlusIcon} from '../../../../../../../public/icons';

import {deleteApiProperty, fetchApiProperties} from '@/api/property.api';
import {LocationEnum} from '@/lib/commons/enums';
import {IPagination, IProperty} from '@/lib/commons/interfaces';
import {paginationDefault} from '@/lib/commons/const/pagination.const';
import {kebabToPascalWithSpaces} from '@/lib/helper/convert.helper';

import {Spin} from 'antd';
import {getCookieUserRole} from '@/lib/helper';
import {
  conditioUnitOptions,
  unitSizeOptions,
} from '@/lib/commons/const/global.const';
import {ReqPropertiesDTO} from '@/lib/commons/dto/request';
import Input from '@/components/templates/form/input/InputField';

const PropertiesPage = () => {
  const router = useRouter();
  const params = useParams();

  let {location} = params as any; // Menangkap location dari URL

  location = kebabToPascalWithSpaces(location.toString());

  //pengecekan location jika tidak ada return not found
  if (location.toString().toLowerCase() == 'scbd') {
    location = LocationEnum.SCBD;
  }

  const checkLocation = Object.values(LocationEnum).includes(location);

  if (!checkLocation && location !== 'Pik & Pluit') {
    redirect('/not-found');
  }

  //initiate data prop
  const [properties, setProperties] = useState<IProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState<IPagination>(paginationDefault);
  const [page, setPage] = useState(1);

  const [userRole, setUserRole] = useState<string>();

  //initiate const for filter
  const [searchKeyword, setSearchKeyword] = useState('');
  const [condition, setCondition] = useState('');
  const [unitSize, setUnitSize] = useState<number | null>(null);
  const [minRentSqm, setMinRentSqm] = useState<any>('');
  const [maxRentSqm, setMaxRentSqm] = useState<any>('');

  //get first data
  useEffect(() => {
    fetchApiProperties({
      page: 1,
      limit: 10,
      location: location == 'scbd' ? LocationEnum.SCBD : location,
      sort: 'name',
      order: 'asc',
    })
      .then(res => {
        console.log('data', res.data);

        setProperties(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        console.log('err', err);

        setError(err);
        setLoading(false);
      });

    getCookieUserRole().then(res => {
      setUserRole(res);
    });
  }, [location]);

  //get data next pagination
  const nextPage = (value: number) => {
    setPage(value);

    const filter: ReqPropertiesDTO = {
      page: value,
      limit: 10,
      location: location == 'Scbd' ? LocationEnum.SCBD : location,
      sort: 'name',
      order: 'asc',
    };

    if (condition) {
      Object.assign(filter, {condition});
    }

    if (unitSize) {
      Object.assign(filter, {unit_size: unitSize});
    }

    if (searchKeyword) {
      Object.assign(filter, {search_keyword: searchKeyword});
    }

    setLoading(true);
    fetchApiProperties(filter)
      .then(res => {
        setProperties(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  };

  //handling data delete
  const handleDelete = async (id: number) => {
    await deleteApiProperty(id);
    router.refresh();
    nextPage(1);
  };

  //handling create data
  const handleCreate = () => {
    setLoading(true);
    router.push('/form/property/0');
  };

  const searchTerm = useRef<HTMLInputElement>(null);

  const onSearch = (e: FormEvent) => {
    e.preventDefault(); // Mencegah reload halaman
    const searchValue = searchTerm.current?.value ?? '';
    setSearchKeyword(searchValue);

    const filter: ReqPropertiesDTO = {
      page: 1,
      limit: 10,
      location: location == 'Scbd' ? LocationEnum.SCBD : location,
      search_keyword: searchValue,
    };

    if (condition) {
      Object.assign(filter, {condition});
    }

    if (unitSize) {
      Object.assign(filter, {unit_size: unitSize});
    }

    if (searchKeyword) {
      Object.assign(filter, {search_keyword: searchKeyword});
    }

    setLoading(true);
    fetchApiProperties(filter)
      .then(res => {
        setProperties(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  };

  //data untuk filter
  const onFilter = async (value: string, type: string) => {
    const filter: ReqPropertiesDTO = {
      page: 1,
      limit: 10,
      location: location == 'Scbd' ? LocationEnum.SCBD : location,
    };

    if (type == 'condition') {
      if (value !== 'All') {
        setCondition(value);
        Object.assign(filter, {condition: value});
      } else {
        setCondition('');
      }
    } else if (type == 'unit size') {
      if (value !== 'All') {
        setUnitSize(Number(value));
        Object.assign(filter, {unit_size: value});
      } else {
        setUnitSize(null);
      }
    } else if (type == 'price') {
      if (minRentSqm && maxRentSqm) {
        Object.assign(filter, {
          min_rent_sqm: Number(minRentSqm),
          max_rent_sqm: Number(maxRentSqm),
        });
      }
    }

    if (searchKeyword) {
      Object.assign(filter, {search_keyword: searchKeyword});
    }

    setLoading(true);
    fetchApiProperties(filter)
      .then(res => {
        setProperties(res.data);
        setPagination(res.pagination);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  };

  return (
    <div>
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
          {error}
        </div>
      )}

      <div className="space-y-6">
        <Spin spinning={loading} tip="Loading..." size="large">
          <ComponentCard title="List Property">
            <div className="flex gap-5">
              {userRole && userRole == 'admin' && (
                <Button
                  className="hover:text-primary"
                  variant="primary"
                  onClick={handleCreate}
                  size="sm"
                  startIcon={<PlusIcon />}
                >
                  Create
                </Button>
              )}

              <SearchInput
                onSubmit={onSearch}
                searchInput={searchTerm}
                position="custom"
              />

              <Select
                options={conditioUnitOptions}
                placeholder="Condition"
                onChange={value => {
                  onFilter(value, 'condition');
                }}
                className="dark:bg-dark-900 ml-100"
                widthFull={false}
              />

              <Select
                options={unitSizeOptions}
                placeholder="Unit Size"
                onChange={value => {
                  onFilter(value, 'unit size');
                }}
                className="dark:bg-dark-900 ml-100"
                widthFull={false}
              />

              <InputNumber
                min={1}
                max={100000}
                placeholder="min price"
                onChange={value => {
                  setMinRentSqm(value);
                }}
              />

              <InputNumber
                min={1}
                max={100000}
                placeholder="max price"
                onChange={value => {
                  setMaxRentSqm(value);
                }}
              />

              <Button
                className="hover:text-primary"
                variant="primary"
                onClick={() => {
                  onFilter('', 'price');
                }}
                size="sm"
                // startIcon={<PlusIcon />}
              >
                Apply Price
              </Button>
            </div>

            <TableProperty
              properties={properties}
              onDelete={handleDelete}
              setLoading={() => setLoading(true)}
              adminRole={userRole}
            />

            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.total_page}
              onPageChange={nextPage}
            />
          </ComponentCard>
        </Spin>
      </div>
    </div>
  );
};

export default PropertiesPage;
