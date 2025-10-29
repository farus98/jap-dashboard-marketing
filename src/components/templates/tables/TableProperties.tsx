'use-client';
import React, {useEffect, useState} from 'react';
import {useRouter} from 'next/navigation';

import '@ant-design/v5-patch-for-react-19';
import {Empty} from 'antd';

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '../../atoms/ui/table';

import {IProperty, IPropertyPic, IUnit} from '@/lib/commons/interfaces';
import {
  colThNearbyChild,
  // colThOvertimePriceChild,
  colThParkingChild,
  // colThPriceChild,
  colThRowOne,
  // colThServiceChargeChild,
  colThSpecChild,
  colThUnitChild,
  resColSpan,
} from '@/lib/commons/const/property.const';
import Button from '@/components/atoms/ui/button/Button';

type TableProps = {
  properties: IProperty[];
  onDelete: (id: number) => void;
  setLoading: () => void;
  adminRole: string | undefined;
};

const TableProperty: React.FC<TableProps> = ({
  properties,
  onDelete,
  setLoading,
  adminRole,
}) => {
  const router = useRouter();

  //function handle edit
  const handleEdit = (property_id: number) => {
    setLoading();
    router.push(`/form/property/${property_id}`);
  };

  console.log('proper', properties);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-h-[600px] overflow-y-auto max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table className="table-auto">
            <TableHeader className="max-h-[600px] overflow-y-auto bg-slate-50 dark:border-white/[0.05] dark:bg-white/[0.03] sticky top-0 z-10 ">
              {/* Baris header pertama */}
              <TableRow>
                {colThRowOne.map((dt, index) => {
                  if (dt.cell_name == 'Actions') {
                    if (adminRole && adminRole === 'admin') {
                      return (
                        <TableCell
                          key={index}
                          isHeader
                          rowSpan={3} // Membuat cell "no" merentang 2 baris
                          colSpan={resColSpan(dt.cell_name)} // Membuat cell "price" merentang 2 kolom
                          className="px-10 py-3 text-center text-base font-medium text-gray-600 dark:text-white/90 border border-gray-100 border-t border-y-black"
                        >
                          {dt.cell_name}
                        </TableCell>
                      );
                    }
                  } else {
                    return (
                      <TableCell
                        key={index}
                        isHeader
                        rowSpan={dt.cell_row_span} // Membuat cell "no" merentang 2 baris
                        colSpan={resColSpan(dt.cell_name)} // Membuat cell "price" merentang 2 kolom
                        className="px-10 py-3 text-center text-base font-medium text-gray-600 dark:text-white/90 border border-blue-200"
                      >
                        {dt.cell_name}
                      </TableCell>
                    );
                  }
                })}
              </TableRow>

              {/* Baris header kedua */}
              <TableRow>
                {colThUnitChild.map((dt, index) => (
                  <TableCell
                    key={index}
                    isHeader
                    rowSpan={2}
                    className="px-10 py-5 text-center text-base font-medium text-gray-600 dark:text-white/90 border border-blue-200"
                  >
                    {dt}
                  </TableCell>
                ))}

                {colThSpecChild.map((dt, index) => (
                  <TableCell
                    key={index}
                    isHeader
                    rowSpan={2}
                    className="px-15 py-3 text-center text-base font-medium text-gray-600 dark:text-white/90 border border-blue-200"
                  >
                    {dt}
                  </TableCell>
                ))}

                {colThParkingChild.map((dt, index) => (
                  <TableCell
                    key={index}
                    isHeader
                    className="px-2 py-3 text-center text-base font-medium text-gray-600 dark:text-white/90 border border-blue-200"
                  >
                    {dt}
                  </TableCell>
                ))}

                {colThNearbyChild.map((dt, index) => (
                  <TableCell
                    key={index}
                    isHeader
                    rowSpan={2}
                    className="px-5 py-3 text-center text-base font-medium text-gray-600 dark:text-white/90 border border-gray-100 border-t border-y"
                  >
                    {dt}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {properties.map((dt: IProperty, index: number) => (
                <React.Fragment key={dt.property_id}>
                  {dt.units.length > 0 ? (
                    dt.units.map((unit: IUnit, i: number) => (
                      <TableRow key={i}>
                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? index + 1 : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.name : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.address : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.koordinat_map : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.property_type : ''}
                        </TableCell>

                        {/* baris unit */}
                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.status}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.floor}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.size}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.condition}
                        </TableCell>

                        {/* baris Price */}
                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.available ? 'Available' : 'Rent'}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.ground_floor : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.rent_price}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {dt.price.service_charge.price}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {dt.price.service_charge.info}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.rent_average : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.spesification.property_size : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.completion : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.spesification.total_floor : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.spesification.size_floor : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.spesification.office_hours_weekday : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.spesification.office_hours_weekend : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.parking_charge.reserved.car : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0
                            ? dt.price.parking_charge.reserved.motorcycle
                            : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0
                            ? dt.price.parking_charge.unreserved.car
                            : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0
                            ? dt.price.parking_charge.unreserved.motorcycle
                            : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.overtime.electricity : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.overtime.lighting : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.overtime.ac : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.nearby.bus_station : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.nearby.hospital : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.nearby.police : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.nearby.mall : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.price.phone_deposit : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.pic_name}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {unit.pic_phone}
                        </TableCell>
                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.amenities : ''}
                        </TableCell>

                        <TableCell
                          className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 ${
                            i === 0 && 'bg-blue-50'
                          }`}
                        >
                          {i === 0 ? dt.spesification.provider_internet : ''}
                        </TableCell>

                        {adminRole && adminRole === 'admin' && (
                          <TableCell
                            className={`items-center justify-center text-center ${
                              i === 0 && 'bg-blue-50'
                            }`}
                          >
                            {i === 0 ? (
                              <>
                                <Button
                                  size="sm"
                                  className="m-5"
                                  onClick={() => handleEdit(dt.property_id)}
                                >
                                  Edit
                                </Button>

                                <Button
                                  size="sm"
                                  className="m-5"
                                  variant="remove"
                                  onClick={() => onDelete(dt.property_id)}
                                >
                                  Remove
                                </Button>
                              </>
                            ) : (
                              ''
                            )}
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {index + 1}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.name}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.address}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 
                           bg-blue-50
                        `}
                      >
                        {dt.koordinat_map}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.property_type}
                      </TableCell>

                      {/* baris unit */}
                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.ground_floor}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.rent_average}
                      </TableCell>
                      {/* end baris unit */}

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.service_charge.price}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.service_charge.info}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.spesification.property_size}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.completion}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.spesification.total_floor}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.spesification.size_floor}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.spesification.office_hours_weekday}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.spesification.office_hours_weekend}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.parking_charge.reserved.car}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.parking_charge.reserved.motorcycle}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.parking_charge.unreserved.car}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.parking_charge.unreserved.motorcycle}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.overtime.electricity}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.overtime.lighting}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.overtime.ac}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.nearby.bus_station}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.nearby.hospital}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.nearby.police}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.nearby.mall}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.price.phone_deposit}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {/* {dt.pic_name} */}
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {/* {dt.pic_phone} */}
                        {''}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-space-2 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.amenities}
                      </TableCell>

                      <TableCell
                        className={`px-5 py-3 text-gray-700 text-center text-theme-sm dark:text-gray-400 bg-blue-50`}
                      >
                        {dt.spesification.provider_internet}
                      </TableCell>

                      {adminRole && adminRole === 'admin' && (
                        <TableCell
                          className={`items-center justify-center text-center bg-blue-50`}
                        >
                          <Button
                            size="sm"
                            className="m-5"
                            onClick={() => handleEdit(dt.property_id)}
                          >
                            Edit
                          </Button>

                          <Button
                            size="sm"
                            className="m-5"
                            variant="remove"
                            onClick={() => onDelete(dt.property_id)}
                          >
                            Remove
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  )}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      {properties.length === 0 && (
        <div className="m-20">
          <Empty />
        </div>
      )}
    </div>
  );
};

export default TableProperty;
