import React from 'react';
import { ScrollArea } from '../../ui/scroll-area';
import { Button } from '../../ui/button';
import { Separator } from '../../ui/separator';
import { FileText, Phone, User, Shield, Video } from 'lucide-react';
import { cn } from '../../ui/utils';
import { SidebarShell } from '../../molecules/SidebarShell';

interface SidebarRightProps {
  selectedItem: any | null; // Detailed type would be better
}

export const StationSidebarRight = ({ selectedItem }: SidebarRightProps) => {

  // Mock data generator based on selection type
  const getDetails = (item: any) => {
    switch (item.type) {
      case 'camera':
        return {
          title: item.name || '高清球机 001',
          subtitle: '编号: C-B1-E-001',
          icon: <Video className="text-blue-400" />,
          status: '在线',
          fields: [
            { label: '设备类型', value: '4K高清全景球机' },
            { label: '覆盖区域', value: 'B1 站厅层 东侧入口' },
            { label: 'IP地址', value: '192.168.10.45' },
            { label: '维保单位', value: '海康威视维保组' },
            { label: '安装日期', value: '2023-05-12' },
          ],
          actions: ['查看实时画面', '调取回放']
        };
      case 'equipment':
        return {
          title: item.name || '微型消防站',
          subtitle: '编号: EQ-B2-04',
          icon: <Shield className="text-cyan-400" />,
          status: '正常',
          fields: [
            { label: '配置标准', value: '一级防恐标准' },
            { label: '上次巡检', value: '2024-03-20 (张三)' },
            { label: '包含物资', value: '灭火器x4, 防爆毯x1, 盾牌x2' },
            { label: '有效期至', value: '2025-12-31' },
          ],
          actions: ['查看巡检记录', '报修']
        };
      case 'post':
        return {
          title: item.name || '警务室',
          subtitle: '房间编号: R-B1-001',
          icon: <User className="text-green-400" />,
          fields: [
            { label: '所在楼层', value: 'B1 站厅层' },
            { label: '具体位置', value: '东侧付费区外、靠近3号出入口' },
            { label: '面积', value: '25㎡' },
            { label: '建成日期', value: '2023-05-12' },
            { label: '管辖单位', value: '城市广场站派出所' },
            { label: '功能定位', value: '综合执勤、接处警、临时询问' },
            { label: '标准配备', value: '办公桌×2、监控终端×1、单警装备柜×1、武器柜×1' },
            { label: '通信设备', value: '固定电话、对讲机基站、一键报警终端' },
          ],
          actions: ['进入排班', '发起巡逻']
        };
      default:
        return {
          title: item.name,
          subtitle: '未知类型',
          icon: <FileText />,
          status: '未知',
          fields: [],
          actions: []
        };
    }
  };

  const details = getDetails(selectedItem);

  return (
    <SidebarShell
      glass
      as="aside"
      width="w-80"
side="right"
      header={selectedItem ? (
        <div className="p-6 bg-slate-900/30">
          <div className="flex items-start mb-4">
            <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 shadow-lg">
              {details.icon}
            </div>
          </div>
          <h2 className="text-xl font-bold text-white mb-1">{details.title}</h2>
          <p className="text-sm text-slate-400 font-mono">{details.subtitle}</p>
        </div>
      ) : undefined}
      footer={selectedItem ? (
        <div className="p-4 bg-slate-900/30 grid grid-cols-2 gap-3">
          {details.actions.map((action, i) => (
            <Button key={i} variant="outline" className="w-full text-xs h-9 border-slate-700 bg-slate-800/50 hover:bg-slate-700 hover:text-cyan-400">
              {action}
            </Button>
          ))}
        </div>
      ) : undefined}
      contentClassName={!selectedItem ? "flex flex-col items-center justify-center text-slate-500 p-8 text-center" : undefined}
    >
      {!selectedItem ? (
        <>
          <div className="w-16 h-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
            <FileText size={32} className="opacity-50" />
          </div>
          <h3 className="text-lg font-medium text-slate-300 mb-2">未选择对象</h3>
          <p className="text-sm">请在左侧列表或中间地图上点击查看详细档案</p>
        </>
      ) : (
        <ScrollArea className="h-full p-6">
          <div className="space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-cyan-500 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1 h-3 bg-cyan-500 rounded-full"/> 基础属性
              </h4>
              <div className="grid gap-3">
                {details.fields.map((field, i) => (
                  <div key={i} className="flex flex-col gap-1 p-2 rounded bg-slate-800/30 border border-slate-800/50">
                    <span className="text-[10px] text-slate-500 uppercase">{field.label}</span>
                    <span className="text-sm text-slate-200 font-medium">{field.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-slate-700/50" />

            <div className="space-y-4">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                <span className="w-1 h-3 bg-slate-500 rounded-full"/> 责任人信息
              </h4>
              <div className="flex items-center gap-4 bg-slate-800/30 p-3 rounded-lg border border-slate-800">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                  <User size={20} className="text-slate-400" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">王警官</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1">
                    <Phone size={10} /> 138-1234-5678
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      )}
    </SidebarShell>
  );
};