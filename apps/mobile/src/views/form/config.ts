import type { FormFields } from '@/components/SimpleForm/types';

const formFields = {
  mobile: {
    label: '手机号',
    type: 'tel',
    placeholder: '请输入手机号',
    defaultValue: '13333333333',
    maxlength: 11,
    attrs: {},
    rules: [
      {
        required: true,
        message: '请输入手机号',
        trigger: 'onBlur',
      },
      {
        pattern: new RegExp(/^1\d{10}$/, 'g'),
        message: '请输入正确的手机号',
        trigger: 'onBlur',
      },
    ],
  },
  password: {
    label: '密码',
    type: 'password',
    placeholder: '请输入密码',
    defaultValue: '1234',
    attrs: {},
    rules: [
      {
        required: true,
        message: '请输入密码',
        trigger: 'onBlur',
      },
    ],
  },
  switch: {
    type: 'switch',
    attrs: {
      label: '开关',
    },
    switchAttrs: {
      disabled: false,
    },
  },
  radio: {
    type: 'radio',
    defaultValue: 0,
    attrs: {
      label: '单选',
    },
    groupAttrs: {},
    data: [
      { label: '全部', value: 0, disabled: true },
      { label: '男', value: 1 },
      { label: '女', value: 2 },
    ],
  },
  checkbox: {
    type: 'checkbox',
    attrs: {
      label: '多选',
    },
    groupAttrs: {},
    data: [
      { label: '全部', value: 0, disabled: true },
      { label: '男', value: 1 },
      { label: '女', value: 2 },
    ],
  },
  stepper: {
    type: 'stepper',
    attrs: {
      label: '步进器',
    },
    stepperAttrs: {
      disabled: false,
    },
  },
  rate: {
    type: 'rate',
    attrs: {
      label: '评分',
    },
    rateAttrs: {
      disabled: false,
    },
  },
  slider: {
    type: 'slider',
    attrs: {
      label: '滑块',
    },
    sliderAttrs: {
      disabled: false,
    },
  },
  uploader: {
    type: 'uploader',
    defaultValue: [{ url: 'https://fastly.jsdelivr.net/npm/@vant/assets/leaf.jpeg' }],
    attrs: {
      label: '文件上传',
    },
    uploaderAttrs: {
      multiple: false,
    },
  },
  picker: {
    type: 'picker',
    defaultValue: ['Tuesday', 'Afternoon', 'Ningbo'],
    attrs: {
      label: '选择器',
    },
    popupAttrs: {
      position: 'bottom',
    },
    pickerAttrs: {
      columns: [
        [
          { label: '周一', value: 'Monday' },
          { label: '周二', value: 'Tuesday' },
          { label: '周三', value: 'Wednesday' },
          { label: '周四', value: 'Thursday' },
          { label: '周五', value: 'Friday' },
        ],
        [
          { label: '上午', value: 'Morning' },
          { label: '下午', value: 'Afternoon' },
          { label: '晚上', value: 'Evening' },
        ],
        [
          { label: '杭州', value: 'Hangzhou' },
          { label: '宁波', value: 'Ningbo' },
          { label: '温州', value: 'Wenzhou' },
          { label: '绍兴', value: 'Shaoxing' },
          { label: '湖州', value: 'Huzhou' },
        ],
      ],
    },
  },
  cascader: {
    type: 'cascader',
    defaultValue: '3201001',
    attrs: {
      label: '级联选择',
    },
    popupAttrs: {
      position: 'bottom',
    },
    cascaderAttrs: {
      title: '选择城市',
      options: [
        {
          label: '浙江省',
          value: '330000',
          children: [{ label: '杭州市', value: '330100' }],
        },
        {
          label: '江苏省',
          value: '320000',
          children: [{ label: '南京市', value: '320100', children: [{ label: '县', value: '3201001' }] }],
        },
      ],
    },
  },
  datePicker: {
    type: 'datePicker',
    defaultValue: ['2024', '05', '24'],
    attrs: {
      label: '日期选择',
    },
    popupAttrs: {
      position: 'bottom',
    },
    datePickerAttrs: {},
  },
  timePicker: {
    type: 'timePicker',
    defaultValue: ['20', '30', '00'],
    attrs: {
      label: '时间选择',
    },
    popupAttrs: {
      position: 'bottom',
    },
    timePickerAttrs: {},
  },
  calendar: {
    type: 'calendar',
    defaultValue: [new Date('2024/10/20'), new Date('2024/10/29')],
    attrs: {
      label: '日历',
    },
    calendarAttrs: {
      type: 'multiple',
      minDate: new Date('2024/01/01'),
    },
  },
} satisfies FormFields;

export default formFields;
