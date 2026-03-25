import { TimePeriod } from '../molecules/TimePeriodSelector';

export const getMockData = (period: TimePeriod) => {
  const multiplier = {
    day: 0.1,
    week: 0.8,
    month: 1.0,
    year: 10.0,
  }[period];

  const round = (num: number) => Math.floor(num * multiplier);

  // 1. Trend Area Chart Data
  const trendData = {
    day: Array.from({ length: 24 }, (_, i) => ({ name: `${i}:00`, value: Math.floor(Math.random() * 10) + 1 })),
    week: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map(day => ({ name: day, value: Math.floor(Math.random() * 50) + 20 })),
    month: [
      { name: '12-01', value: 42 }, { name: '12-05', value: 38 },
      { name: '12-10', value: 55 }, { name: '12-15', value: 48 },
      { name: '12-20', value: 52 }, { name: '12-25', value: 45 }, { name: '12-30', value: 50 }
    ],
    year: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'].map(m => ({ name: m, value: Math.floor(Math.random() * 500) + 200 })),
  };

  // 1.5 Time Distribution Data (0-24h)
  const timeDistributionData = Array.from({ length: 24 }, (_, i) => ({
    name: `${i}时`,
    value: Math.floor(Math.random() * 40 * multiplier) + 5
  }));

  // 2. Type Ring Chart -> 警情类型分布 (Police Case Type Distribution)
  const typeData = [
    { name: '物品遗失', value: round(380) },
    { name: '咨询', value: round(520) },
    { name: '求助', value: round(290) },
    { name: '纠纷', value: round(210) },
    { name: '盗窃', value: round(95) },
    { name: '事故', value: round(180) },
    { name: '人员走失', value: round(120) },
  ];

  // 3. Weather Rose Chart
  const weatherData = [
    { name: '晴天', value: round(580) },
    { name: '雨天', value: round(220) },
    { name: '雾天', value: round(85) },
    { name: '雪天', value: round(45) },
  ];

  // 4. Road Rank List -> TOP5 安检预警 (Security Check Alerts)
  const roadData = [
    { name: '违禁品查获', value: round(128) },
    { name: '行李异常', value: round(95) },
    { name: '人员异常行为', value: round(73) },
    { name: '安检设备报警', value: round(62) },
    { name: '可疑物品', value: round(48) },
    { name: '身份核验异常', value: round(35) },
    { name: '液体超标', value: round(28) },
    { name: '金属探测预警', value: round(22) },
  ];

  // 5. Shape Tree Map -> 大客流事件等级分布 (Large Crowd Event Levels)
  const shapeData = [
    { name: '一级', value: round(85) },      // 最高等级
    { name: '二级', value: round(145) },
    { name: '三级', value: round(220) },
    { name: '四级', value: round(180) },
    { name: '关注级', value: round(340) },   // 数量最多
  ];

  // 6. Vehicle Pictorial Bar -> 预警类型分布 (Alert Type Distribution)
  const vehicleData = [
    { name: '票卡异常', value: round(385) },
    { name: '人员预警', value: round(290) },
    { name: '视频预警', value: round(245) },
    { name: '人流', value: round(420) },
    { name: '经济', value: round(165) },
  ];

  // 7. Facility Ring Chart
  const facilityData = [
    { name: '护栏', value: round(320), color: '#0ea5e9' }, 
    { name: '标志牌', value: round(180), color: '#8b5cf6' }, 
    { name: '信号灯', value: round(120), color: '#f59e0b' }, 
    { name: '其他', value: round(80), color: '#64748b' },   
  ];

  // 8. Violation Pictorial Bar
  const violationData = [
    { name: '超速', value: round(285) },
    { name: '酒驾', value: round(92) },
    { name: '闯红灯', value: round(168) },
    { name: '违规变道', value: round(145) },
    { name: '疲劳驾驶', value: round(78) },
  ];

  // 9. Surveillance Camera Feeds
  const surveillanceData = [
    { id: 'CAM-001', location: '1号线 柯桥站 站台', status: 'normal', url: 'https://images.unsplash.com/photo-1759931860668-614644e5818e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBwbGF0Zm9ybSUyMGNyb3dkJTIwYmx1cnxlbnwxfHx8fDE3NjcwOTE1MDN8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: 'CAM-002', location: '1号线 越王路站 闸机', status: 'normal', url: 'https://images.unsplash.com/photo-1569784210445-990e7e44ccfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjB0dXJuc3RpbGUlMjBnYXRlc3xlbnwxfHx8fDE3NjcwOTE1MDN8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: 'CAM-003', location: '2号线 中兴路站 安检', status: 'warning', url: 'https://images.unsplash.com/photo-1678031267205-5362f547f3cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBzZWN1cml0eSUyMGNoZWNrcG9pbnQlMjB4cmF5fGVufDF8fHx8MTc2NzA5MTUwM3ww&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: 'CAM-004', location: '2号线 袍江站 电梯', status: 'normal', url: 'https://images.unsplash.com/photo-1611349105910-acdce7776996?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRybyUyMHN0YXRpb24lMjBlc2NhbGF0b3J8ZW58MXx8fHwxNzY3MDkxNTAzfDA&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: 'CAM-005', location: '1号线 车厢内部 05车', status: 'normal', url: 'https://images.unsplash.com/photo-1653866113845-6a205a612c8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjB0cmFpbiUyMGludGVyaW9yJTIwY2N0dnxlbnwxfHx8fDE3NjcwOTE1MDN8MA&ixlib=rb-4.1.0&q=80&w=1080' },
    { id: 'CAM-006', location: '调度中心 全局监控', status: 'normal', url: 'https://images.unsplash.com/photo-1706983075197-d98fd3ca59ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdWJ3YXklMjBjb250cm9sJTIwcm9vbSUyMHNjcmVlbnN8ZW58MXx8fHwxNzY3MDkxNTAzfDA&ixlib=rb-4.1.0&q=80&w=1080' },
  ];

  return {
    trendData: trendData[period],
    timeDistributionData,
    typeData,
    weatherData,
    roadData,
    shapeData,
    vehicleData,
    facilityData,
    violationData,
    surveillanceData
  };
};