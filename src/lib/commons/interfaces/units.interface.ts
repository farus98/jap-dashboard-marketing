import {ConditionUnitEnum, PropertyStatusEnum} from '../enums';

export interface IUnit {
  unit_id: string;
  property_id: number;
  size: number;
  floor: string;
  condition: ConditionUnitEnum;
  available: boolean;
  rent_price: number;
  // service_charge_info: string;
  // service_charge_price: number;
  pic_name: string;
  pic_phone: string;
  status: PropertyStatusEnum;
  created_at?: string;
  upstringd_at?: string;
  deleted_at?: string;
  created_by?: string;
  upstringd_by?: string;
  deleted_by?: string;
}
