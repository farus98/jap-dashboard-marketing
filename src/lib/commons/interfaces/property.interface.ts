import {
  LocationEnum,
  PropertyStatusEnum,
  PropertyTypeEnum,
  StatusPublishEnum,
} from '../enums';

import {IMedia} from './media.interface';
import {IUnit} from './units.interface';

export interface IProperty {
  property_id: number;
  property_status: PropertyStatusEnum;
  popular: number;
  name: string;
  slug: string;
  description: string;
  status_publish: StatusPublishEnum;
  url_youtube: string;
  thumbnail?: any;
  address: string;
  location: LocationEnum;
  koordinat_map: string;
  property_type: PropertyTypeEnum[];
  price: {
    phone_deposit: string;
    booking_deposit: string;
    security_deposit: string;
    overtime: {
      electricity: string;
      lighting: string;
      ac: string;
    };
    ground_floor: number;
    rent_average: number;
    service_charge: {
      price: number;
      info: string;
    };
    parking_charge: {
      reserved: {
        car: string;
        motorcycle: string;
      };
      unreserved: {
        car: string;
        motorcycle: string;
      };
    };
  };
  seo_key: string;
  completion: string;
  amenities: string[];
  spesification: {
    property_size: string;
    office_hours_weekday?: string;
    office_hours_weekend?: string;
    total_floor?: number;
    size_floor?: number;
    provider_internet?: string;
  };
  nearby: {
    bus_station: string;
    hospital: string;
    police: string;
    mall: string;
  };
  telecommunication: {
    isp: boolean;
    fiber_optic: boolean;
    wifi: boolean;
  };
  fire_safety: {
    sprinkle: boolean;
    heat_detector: boolean;
    smoke_detector: boolean;
  };
  terms: {
    minium_lease: string;
    payment: string;
  };
  other_info: {
    loading_capacity: string;
    ac_system: string;
    ac_zoning: string;
    electricity: string;
    power_unit: string;
  };
  ac_info: string;
  electricity_info: string;
  lighting_info: string;
  property_feature?: any[];
  //join table
  units: IUnit[];
  images: IMedia[];
  pic: IPropertyPic[];
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
  created_by?: string;
  updated_by?: string;
  deleted_by?: string;
}

export interface IPropertyPic {
  id: string;
  property_id: number;
  pic_name: string;
  pic_phone: string;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date;
  created_by: string;
  updated_by: string;
  deleted_by: string;
}
