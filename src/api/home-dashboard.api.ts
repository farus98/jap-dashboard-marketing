import {Get} from './base.api';

import {PaginationDTO} from '@/lib/commons/dto/request';
import {ResponseAPI} from '@/lib/commons/interfaces';
import {IDashboardHome} from '@/lib/commons/interfaces/home-dashboard.interface';

const urlV1 = '/api/v1/dashboard/charts/home';

export async function fetchApiDashboardHome(): Promise<
  ResponseAPI<IDashboardHome>
> {
  try {
    return await Get(urlV1);
  } catch (error: any) {
    console.log('error fetch dashboard home', error);
    throw new Error(error);
  }
}
