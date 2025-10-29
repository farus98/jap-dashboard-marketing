import {IProperty} from './property.interface';

interface CommonCharts {
  location: string;
  count: number;
}

interface UnitCharts {
  status: string;
  count: number;
}

export interface IDashboardHome {
  charts: {
    hasBeenUpdated: CommonCharts[];
    pieCharts: {
      statisctisUpdated: {
        olderOneMonth: number;
        lastUpdate: number;
      };
      units: UnitCharts[];
      luasan: {
        a: CommonCharts[];
        b: CommonCharts[];
        c: CommonCharts[];
        d: CommonCharts[];
        e: CommonCharts[];
      };
    };
    jumlahProperty: CommonCharts[];
  };
  tabels: Partial<IProperty>[];
}
