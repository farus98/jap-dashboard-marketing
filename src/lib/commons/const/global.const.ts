import {ConditionUnitEnum, StatusPublishEnum} from '../enums';

export const statusPublishOption = Object.values(StatusPublishEnum).map(loc => {
  return {value: loc, label: loc};
});

export const booleanOptions = [
  {
    value: 'Yes',
    label: 'Yes',
  },
  {value: 'No', label: 'No'},
];

export const conditioUnitOptions: any = Object.values(ConditionUnitEnum).map(
  loc => {
    return {value: loc, label: loc};
  }
);
conditioUnitOptions.unshift({value: 'All', label: 'All'});

export const unitSizeOptions = [
  {value: 'All', label: 'All'},
  {
    value: 100,
    label: '100',
  },
  {
    value: 200,
    label: '200',
  },
  {
    value: 300,
    label: '300',
  },
  {
    value: 400,
    label: '400',
  },
  {
    value: 500,
    label: '500',
  },
  {
    value: 600,
    label: '600',
  },
  {
    value: 700,
    label: '700',
  },
  {
    value: 800,
    label: '800',
  },
  {
    value: 900,
    label: '900',
  },
  {
    value: 1000,
    label: '1000',
  },
];
