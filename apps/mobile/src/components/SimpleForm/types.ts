export interface FieldOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  children?: FieldOption[];
}

export interface BaseFieldConfig {
  label?: string;
  placeholder?: string;
  defaultValue?: any;
  rules?: any[];
  attrs: Record<string, any>;
  [key: string]: any;
}

export interface TextFieldConfig extends BaseFieldConfig {
  type: 'text' | 'tel' | 'digit' | 'number' | 'password' | 'textarea';
}

export interface RadioFieldConfig extends BaseFieldConfig {
  type: 'radio';
  data: FieldOption[];
  groupAttrs: Record<string, any>;
}

export interface CheckboxFieldConfig extends BaseFieldConfig {
  type: 'checkbox';
  data: FieldOption[];
  groupAttrs: Record<string, any>;
}

export interface SwitchFieldConfig extends BaseFieldConfig {
  type: 'switch';
  switchAttrs: Record<string, any>;
}

export interface StepperFieldConfig extends BaseFieldConfig {
  type: 'stepper';
  stepperAttrs: Record<string, any>;
}

export interface RateFieldConfig extends BaseFieldConfig {
  type: 'rate';
  rateAttrs: Record<string, any>;
}

export interface SliderFieldConfig extends BaseFieldConfig {
  type: 'slider';
  sliderAttrs: Record<string, any>;
}

export interface UploaderFieldConfig extends BaseFieldConfig {
  type: 'uploader';
  uploaderAttrs: Record<string, any>;
}

export interface PickerFieldConfig extends BaseFieldConfig {
  type: 'picker';
  popupAttrs: Record<string, any>;
  pickerAttrs: {
    columns: FieldOption[] | FieldOption[][];
    columnsFieldNames?: Record<string, string>;
    [key: string]: any;
  };
}

export interface CascaderFieldConfig extends BaseFieldConfig {
  type: 'cascader';
  popupAttrs: Record<string, any>;
  cascaderAttrs: {
    title?: string;
    options: FieldOption[];
    fieldNames?: Record<string, string>;
    [key: string]: any;
  };
}

export interface DatePickerFieldConfig extends BaseFieldConfig {
  type: 'datePicker';
  popupAttrs: Record<string, any>;
  datePickerAttrs: Record<string, any>;
}

export interface TimePickerFieldConfig extends BaseFieldConfig {
  type: 'timePicker';
  popupAttrs: Record<string, any>;
  timePickerAttrs: Record<string, any>;
}

export interface CalendarFieldConfig extends BaseFieldConfig {
  type: 'calendar';
  calendarAttrs: Record<string, any>;
}

export interface SlotFieldConfig extends BaseFieldConfig {
  type: 'slot';
}

export type FieldConfig =
  | TextFieldConfig
  | RadioFieldConfig
  | CheckboxFieldConfig
  | SwitchFieldConfig
  | StepperFieldConfig
  | RateFieldConfig
  | SliderFieldConfig
  | UploaderFieldConfig
  | PickerFieldConfig
  | CascaderFieldConfig
  | DatePickerFieldConfig
  | TimePickerFieldConfig
  | CalendarFieldConfig
  | SlotFieldConfig;

export type FormFields = Record<string, FieldConfig>;

type FieldConfigWithName<T extends FieldConfig = FieldConfig> = T & { name: string };

export type PickerFieldWithRef = FieldConfigWithName<PickerFieldConfig>;
export type CascaderFieldWithRef = FieldConfigWithName<CascaderFieldConfig>;
export type DatePickerFieldWithRef = FieldConfigWithName<DatePickerFieldConfig>;
export type TimePickerFieldWithRef = FieldConfigWithName<TimePickerFieldConfig>;
export type CalendarFieldWithRef = FieldConfigWithName<CalendarFieldConfig>;
