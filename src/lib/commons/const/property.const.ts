import {LocationEnum, PropertyStatusEnum, PropertyTypeEnum} from '../enums';

export const colThRowOne = [
  {
    cell_name: 'No',
    cell_row_span: 2,
  },
  {
    cell_name: 'Name',
    cell_row_span: 2,
  },
  {
    cell_name: 'Address',
    cell_row_span: 2,
  },
  {
    cell_name: 'Koordinat Map',
    cell_row_span: 2,
  },
  {
    cell_name: 'Property Type',
    cell_row_span: 2,
  },
  {
    cell_name: 'Units',
    cell_row_span: 0,
  },
  {
    cell_name: 'Service Charge Price',
    cell_row_span: 2,
  },
  {
    cell_name: 'Service Charge Info',
    cell_row_span: 2,
  },
  {
    cell_name: 'Price Rent Average',
    cell_row_span: 2,
  },
  {
    cell_name: 'Spesification',
    cell_row_span: 0,
  },
  {
    cell_name: 'Parking Charge',
    cell_row_span: 0,
  },
  {
    cell_name: 'Overtime Electricity',
    cell_row_span: 2,
  },
  {
    cell_name: 'Overtime Lighting',
    cell_row_span: 2,
  },
  {
    cell_name: 'Overtime AC',
    cell_row_span: 2,
  },
  {
    cell_name: 'Nearby',
    cell_row_span: 0,
  },
  {
    cell_name: 'Phone Deposit',
    cell_row_span: 2,
  },
  {
    cell_name: 'PIC Name',
    cell_row_span: 2,
  },
  {
    cell_name: 'PIC Phone',
    cell_row_span: 2,
  },
  {
    cell_name: 'Amenities',
    cell_row_span: 2,
  },
  {
    cell_name: 'Provider Internet',
    cell_row_span: 2,
  },
  {
    cell_name: 'Actions',
    cell_row_span: 2,
  },
];

export const colThUnitChild = [
  'Status',
  'Floor',
  'Size',
  'Condition',
  'Available',
  'Ground Floor',
  'Rent Sqm',
];

export const colThParkingChild = [
  'Reserved Car',
  'Reserved Motorcycle',
  'Unreserved Car',
  'Unreserved Motorcycle',
];

export const colThSpecChild = [
  'Property Size',
  'Completion',
  'Total Floor',
  'Size Floor',
  'Office Hours Weekday',
  'Office Hours Weekend',
];

export const colThNearbyChild = ['Bus Station', 'Hospital', 'Police', 'Mall'];

// export const colThPriceChild = [
//   'Service Charge',
//   // 'Rent Sqm',
//   'Overtime',
//   'Parking Charge',
//   'Deposit',
// ];

// export const colThOvertimePriceChild = ['Electricity', 'Lighting', 'AC'];

export const resColSpan = (name: string) => {
  switch (name) {
    case 'Price':
      return 12;
    case 'Spesification':
      return colThSpecChild.length;
    case 'Nearby':
      return colThNearbyChild.length;
    case 'Units':
      return colThUnitChild.length;
    case 'Parking Charge':
      return colThParkingChild.length;
    default:
      return 0;
  }
};

export const propertiesType = Object.values(PropertyTypeEnum).map(prop => {
  return {value: prop, label: prop};
});

export const propertiesStatus = Object.values(PropertyStatusEnum).map(prop => {
  return {value: prop, label: prop};
});

export const locationsType = Object.values(LocationEnum).map(loc => {
  return {value: loc, label: loc};
});
