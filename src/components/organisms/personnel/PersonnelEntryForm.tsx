import React from 'react';
import { X, User, Save, Upload, Camera } from 'lucide-react';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { cn } from '../../ui/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Label } from '../../ui/label';

interface PersonnelEntryFormProps {
    onClose: () => void;
    isOpen: boolean;
}

export const PersonnelEntryForm = ({ onClose, isOpen }: PersonnelEntryFormProps) => {
    if (!isOpen) return null;

    return (
        <div 
            className="w-[400px] h-full bg-[#0B1221] border-l border-slate-800 flex flex-col shrink-0 animate-in slide-in-from-right-10 duration-300 shadow-2xl"
        >
            {/* Header */}
            <div className="h-14 flex items-center justify-between px-6 border-b border-slate-800 bg-[#0F172A]/50 backdrop-blur-sm shrink-0">
                <span className="font-semibold text-slate-200 flex items-center gap-2">
                    <User size={18} className="text-cyan-500" />
                    人员录入
                </span>
                <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
                    <X size={20} />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-700 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent hover:[&::-webkit-scrollbar-thumb]:bg-slate-600">
                <div className="p-6 space-y-8">
                    {/* Face Photo Section */}
                    <div className="flex flex-col items-center">
                        <div className="w-32 h-32 rounded-lg bg-slate-900 border-2 border-dashed border-slate-700 hover:border-cyan-500/50 transition-colors flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden">
                            <Camera size={24} className="text-slate-500 group-hover:text-cyan-500 mb-2" />
                            <span className="text-xs text-slate-500 group-hover:text-cyan-500">上传/拍摄人脸</span>
                        </div>
                        <p className="mt-2 text-[10px] text-slate-500">支持 JPG, PNG 格式，大小不超过 2MB</p>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-6">
                        
                        {/* 基础信息 */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-800 pb-2">基础信息</h3>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">姓名 <span className="text-rose-500">*</span></Label>
                                    <Input placeholder="真实姓名" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">性别 <span className="text-rose-500">*</span></Label>
                                    <Select>
                                        <SelectTrigger className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectValue placeholder="选择" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectItem value="male">男</SelectItem>
                                            <SelectItem value="female">女</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs text-slate-400">警号 <span className="text-rose-500">*</span></Label>
                                <Input placeholder="请输入6位警号" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50 font-mono" />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">手机号码 <span className="text-rose-500">*</span></Label>
                                    <Input placeholder="11位手机号" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50 font-mono" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">短号</Label>
                                    <Input placeholder="6位短号" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50 font-mono" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">学历</Label>
                                    <Select>
                                        <SelectTrigger className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectValue placeholder="选择学历" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectItem value="bachelor">本科</SelectItem>
                                            <SelectItem value="master">硕士</SelectItem>
                                            <SelectItem value="college">大专</SelectItem>
                                            <SelectItem value="phd">博士</SelectItem>
                                            <SelectItem value="other">其他</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">入职时间</Label>
                                    <Input type="date" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50 block" />
                                </div>
                            </div>
                        </div>

                        {/* 任职信息 */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-800 pb-2">任职信息</h3>
                            
                            <div className="space-y-2">
                                <Label className="text-xs text-slate-400">单位 <span className="text-rose-500">*</span></Label>
                                <Input defaultValue="绍兴市公安局轨道交通分局" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50" />
                            </div>
                             <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">警种 <span className="text-rose-500">*</span></Label>
                                    <Select>
                                        <SelectTrigger className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectValue placeholder="选择警种" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectItem value="role1">特警</SelectItem>
                                            <SelectItem value="role2">治安警</SelectItem>
                                            <SelectItem value="role3">刑警</SelectItem>
                                            <SelectItem value="role4">交警</SelectItem>
                                            <SelectItem value="role5">辅警</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">警衔</Label>
                                    <Select>
                                        <SelectTrigger className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectValue placeholder="选择警衔" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectItem value="r1">二级警督</SelectItem>
                                            <SelectItem value="r2">三级警督</SelectItem>
                                            <SelectItem value="r3">一级警司</SelectItem>
                                            <SelectItem value="r4">二级警司</SelectItem>
                                            <SelectItem value="r5">三级警司</SelectItem>
                                            <SelectItem value="r6">一级警员</SelectItem>
                                            <SelectItem value="r7">辅警</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* 条线通讯录 */}
                        <div className="space-y-4">
                            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-800 pb-2">条线通讯录</h3>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">部门 <span className="text-rose-500">*</span></Label>
                                    <Select>
                                        <SelectTrigger className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectValue placeholder="选择部门" />
                                        </SelectTrigger>
                                        <SelectContent className="bg-slate-900 border-slate-700 text-slate-300">
                                            <SelectItem value="dept1">特警一队</SelectItem>
                                            <SelectItem value="dept2">指挥中心</SelectItem>
                                            <SelectItem value="dept3">奥体中心站派出所</SelectItem>
                                            <SelectItem value="dept4">巡逻中队</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-xs text-slate-400">职务</Label>
                                    <Input placeholder="例如：大队长" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs text-slate-400">办公电话</Label>
                                <Input placeholder="请输入办公电话" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50 font-mono" />
                            </div>

                            <div className="space-y-2">
                                <Label className="text-xs text-slate-400">办公地址</Label>
                                <Input placeholder="请输入办公地址" className="bg-slate-900 border-slate-700 focus:border-cyan-500/50" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 border-t border-slate-800 bg-[#0F172A]/30 flex gap-3">
                <Button variant="outline" onClick={onClose} className="flex-1 border-slate-700 hover:bg-slate-800 text-slate-300">
                    取消
                </Button>
                <Button className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/20 gap-2">
                    <Save size={16} />
                    保存录入
                </Button>
            </div>
        </div>
    );
};
