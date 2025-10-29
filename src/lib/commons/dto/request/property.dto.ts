import {
  ConditionUnitEnum,
  LocationEnum,
  PropertyStatusEnum,
  PropertyTypeEnum,
  StatusPublishEnum,
} from '@/lib/commons/enums';
import {ReqGetDTO} from './global.dto';
import {IProperty} from '@/lib/commons/interfaces';

export class ReqPropertiesDTO extends ReqGetDTO {
  location?: LocationEnum | string;
  property_type?: PropertyTypeEnum;
  property_status?: PropertyStatusEnum | null;
  search_keyword?: string | null;
  condition?: ConditionUnitEnum | null;
  unit_size?: number | null; //filter luasan
  min_rent_sqm?: number | null;
  max_rent_sqm?: number | null;
}

export class ReqCreatePropertyDTO {
  name!: string;
  description!: string;
  address!: string;
  location!: LocationEnum;
  koordinat_map!: string;
  status_publish?: StatusPublishEnum;
  property_type?: PropertyTypeEnum[];
  completion?: string;
  amenities?: string[];
  url_youtube?: string;
  thumbnail?: string;
  price?: {
    phone_deposit?: string;
    booking_deposit?: string;
    security_deposit?: string;
    overtime?: {
      electricity?: string;
      lighting?: string;
      ac?: string;
    };
    ground_floor?: number;
    rent_average?: number;
    service_charge?: {
      price?: number;
      info?: string;
    };
    parking_charge?: {
      reserved?: {
        car?: string;
        motorcycle?: string;
      };
      unreserved?: {
        car?: string;
        motorcycle?: string;
      };
    };
  };
  spesification?: {
    property_size?: number;
    office_hours_weekday?: string;
    office_hours_weekend?: string;
    total_floor?: number;
    size_floor?: string;
    provider_internet?: string;
  };
  nearby?: {
    bus_station?: string;
    hospital?: string;
    police?: string;
    mall?: string;
  };
  terms?: {
    minium_lease?: string;
    payment?: string;
  };
  telecommunication?: {
    isp?: boolean;
    fiber_optic?: boolean;
    wifi?: boolean;
  };
  fire_safety?: {
    sprinkle?: boolean;
    heat_detector?: boolean;
    smoke_detector?: boolean;
  };
  other_info?: {
    loading_capacity?: string;
    ac_system?: string;
    ac_zoning?: string;
    electricity?: string;
    power_unit?: string;
  };
  ac_info!: string;
  electricity_info!: string;
  lighting_info!: string;
  seo_key?: string;
}

export class ReqUpdatePropertyDTO extends ReqCreatePropertyDTO {
  property_id!: number;
}
