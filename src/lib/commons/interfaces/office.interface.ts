import {LocationEnum, PropertyTypeEnum, StatusPublishEnum} from '../enums';

export interface IOfficeDetail {
  office_id?: string;
  name: string;
  slug?: string;
  available: boolean;
  description: string;
  address: string;
  location: LocationEnum | string;
  koordinat_map: string;
  property_type: PropertyTypeEnum | string;
  status_publish: StatusPublishEnum;
  total_unit?: number;
  average_rate_properties: number;
  parking_charge: {
    unreserved: string;
    reserved: string;
    motorcycle: string;
  };
  spesification: {
    property_size: string;
    office_hours_weekday: string;
    office_hours_weekend: string;
    year_built: number;
  };
  features: string[];
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
  created_by?: string;
  updated_by?: string;
  deleted_by?: string;
}

export interface IOfficeList {
  office_id: number;
  name: string;
  slug: string;
  thumbnail?: string;
  location: LocationEnum;
  total_unit: number;
  property_type: any;
  status_publish: string;
  created_at: any;
}
