import React, { useState } from 'react';
import { X, Clock, MapPin, Tag, ListTodo, FileText, ChevronDown, ChevronUp, Plus } from 'lucide-react';
import { cn } from '../ui/utils';
import { toast } from 'sonner@2.0.3';

interface ShiftEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  employeeName: string;
  dateStr: string;
  onSave: (data: any) => void;
}

export const ShiftEditModal = ({ isOpen, onClose, employeeName, dateStr, onSave }: ShiftEditModalProps) => {
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [formData, setFormData] = useState({
    assignee: employeeName,
    shiftColor: 'default',
    time: '',
    position: '',
    jobSite: '',
    tags: '',
    tasks: '',
    notes: '',
    repeat: false,
    saveTemplate: false
  });

  if (!isOpen) return null;

  const handleSubmit = (publish: boolean) => {
    onSave({ ...formData, publish });
    toast.success(publish ? "排班已发布" : "排班已保存");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-2xl bg-[#0f172a] border border-slate-700 rounded-xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700 bg-slate-900/50">
          <h3 className="text-lg font-semibold text-slate-100">
            新建排班: <span className="text-cyan-400">{employeeName}</span> - {dateStr}
          </h3>
          <div className="flex items-center gap-3">
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-700">
          
          {/* Top Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">指派给</label>
              <div className="relative">
                <select 
                  className="w-full h-10 pl-3 pr-8 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 outline-none appearance-none"
                  value={formData.assignee}
                  onChange={(e) => setFormData({...formData, assignee: e.target.value})}
                >
                  <option value={employeeName}>{employeeName}</option>
                  <option value="other">其他人员...</option>
                </select>
                <ChevronDown className="absolute right-3 top-3 text-slate-500 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">排班颜色</label>
              <div className="relative">
                <select 
                  className="w-full h-10 pl-3 pr-8 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 outline-none appearance-none"
                  value={formData.shiftColor}
                  onChange={(e) => setFormData({...formData, shiftColor: e.target.value})}
                >
                  <option value="default">默认 (灰色)</option>
                  <option value="blue">早班 (蓝色)</option>
                  <option value="orange">中班 (橙色)</option>
                  <option value="purple">晚班 (紫色)</option>
                </select>
                <div className="absolute left-3 top-3 w-4 h-4 rounded-full bg-slate-500 pointer-events-none"></div>
                <ChevronDown className="absolute right-3 top-3 text-slate-500 pointer-events-none" size={16} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">时间 *</label>
              <div className="relative">
                <Clock className="absolute left-3 top-3 text-slate-500" size={16} />
                <input 
                  type="text" 
                  placeholder="例如: 9:00 - 18:00"
                  className="w-full h-10 pl-10 pr-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 outline-none placeholder:text-slate-600"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400">岗位/位置</label>
              <div className="relative">
                <select 
                  className="w-full h-10 pl-10 pr-8 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 outline-none appearance-none"
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                >
                  <option value="">无指定位置</option>
                  <option value="gate1">1号闸机口</option>
                  <option value="platform">站台巡逻</option>
                  <option value="center">控制中心</option>
                </select>
                <MapPin className="absolute left-3 top-3 text-slate-500" size={16} />
                <ChevronDown className="absolute right-3 top-3 text-slate-500 pointer-events-none" size={16} />
              </div>
            </div>
          </div>

          {/* Expandable Details */}
          <div className="border border-slate-700 rounded-lg bg-slate-800/30 overflow-hidden">
            <button 
              onClick={() => setDetailsOpen(!detailsOpen)}
              className="w-full flex items-center justify-between px-4 py-3 bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
            >
              <span className="font-medium text-slate-300">更多排班详情</span>
              {detailsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
            
            {detailsOpen && (
              <div className="p-4 grid grid-cols-2 gap-4 animate-in slide-in-from-top-2 duration-200">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">工作地点</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-slate-500" size={16} />
                    <select className="w-full h-10 pl-10 pr-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 outline-none appearance-none">
                      <option>无地点</option>
                      <option>奥体中心站</option>
                      <option>梅山广场站</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-slate-400">标签</label>
                  <div className="relative">
                    <Tag className="absolute left-3 top-3 text-slate-500" size={16} />
                    <select className="w-full h-10 pl-10 pr-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 outline-none appearance-none">
                      <option>选择标签...</option>
                      <option>备勤</option>
                      <option>加班</option>
                      <option>外勤</option>
                    </select>
                  </div>
                </div>

                <div className="col-span-2 space-y-2">
                  <div className="flex justify-between">
                    <label className="text-sm text-slate-400">备注</label>
                    <span className="text-xs text-slate-600">0/350</span>
                  </div>
                  <div className="relative">
                    <FileText className="absolute left-3 top-3 text-slate-500" size={16} />
                    <textarea 
                      rows={3}
                      className="w-full py-2 pl-10 pr-3 bg-slate-900 border border-slate-700 rounded-lg text-slate-200 focus:ring-1 focus:ring-cyan-500 outline-none resize-none placeholder:text-slate-600"
                      placeholder="输入备注信息..."
                    ></textarea>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700 bg-slate-900/50 flex justify-end gap-3">
          <button 
            onClick={() => handleSubmit(true)}
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-lg transition-colors shadow-lg shadow-emerald-900/20"
          >
            保存并发布
          </button>
          <button 
            onClick={() => handleSubmit(false)}
            className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-lg transition-colors shadow-lg shadow-cyan-900/20"
          >
            仅保存
          </button>
        </div>

      </div>
    </div>
  );
};
