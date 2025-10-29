import {IUnit} from './units.interface';

export interface EditableCellUnitProps
  extends React.HTMLAttributes<HTMLElement> {
  editing: boolean;
  dataIndex: string;
  title: any;
  inputType: 'number' | 'text';
  record: IUnit;
  index: number;
}
