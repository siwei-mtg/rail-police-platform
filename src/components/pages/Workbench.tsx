import React from "react";
import { WorkbenchHeader } from "../organisms/WorkbenchHeader";
import { AssistantCard } from "../molecules/AssistantCard";
import {
  CalendarRange,
  Siren,
  Send,
  Users,
  Map,
  Shield,
  Wrench,
  Sliders,
  ClipboardList,
  Video,
  Contact,
  Database,
  Building,
  Network,
} from "lucide-react";

interface WorkbenchProps {
  onNavigate?: (tab: any) => void;
}

export const Workbench = ({
  onNavigate,
}: WorkbenchProps) => {

  const allModules = [
    // Scheduling Category (核心功能)
    {
      id: "scheduling",
      category: "scheduling",
      title: "勤务排班",
      description:
        "智能生成和管理警务人员排班计划，确保警力合理部署与动态调整。",
      icon: <CalendarRange />,
      colorTheme: "blue",
      tags: ["排班优化", "人员调度"],
    },
    {
      id: "task",
      category: "scheduling",
      title: "任务派发",
      description:
        "快速向单警或作战单元下达指令，支持多模态任务推送与实时反馈。",
      icon: <Send />,
      colorTheme: "cyan",
      tags: ["指令下达", "实时反馈"],
    },
    {
      id: "patrol",
      category: "scheduling",
      title: "巡逻管理",
      description:
        "规划重点区域巡逻路线，实时监控巡逻轨迹，确保立体化防控无死角。",
      icon: <Map />,
      colorTheme: "emerald",
      tags: ["路线规划", "轨迹监控"],
    },
    {
      id: "attendance",
      category: "scheduling",
      title: "考勤管理",
      description:
        "自动化记录人员出勤状况，支持排班比对与异常考勤实时预警。",
      icon: <ClipboardList />,
      colorTheme: "indigo",
      tags: ["智能考勤", "异常预警"],
    },

    // Basic Resource Modeling Category (支撑功能)
    {
      id: "personnel",
      category: "basic",
      title: "人员管理",
      description:
        "维护警员全息档案，包括技能专长、通讯方式及实时勤务状态追踪。",
      icon: <Users />,
      colorTheme: "orange",
      tags: ["全息档案", "状态追踪"],
    },
    {
      id: "passenger",
      category: "basic",
      title: "乘客档案",
      description:
        "建立常乘客画像库，分析出行规律与行为特征，支撑精准服务与风险防控。",
      icon: <Contact />,
      colorTheme: "pink",
      tags: ["画像库", "行为分析"],
    },
    {
      id: "station",
      category: "basic",
      title: "站点档案",
      description:
        "构建站点全景数字底座，集成空间结构、设施分布及周边环境数据。",
      icon: <Building />,
      colorTheme: "teal",
      tags: ["数字底座", "空间结构"],
    },
    {
      id: "equipment",
      category: "basic",
      title: "装备管理",
      description:
        "数字化全流程管理警用装备，涵盖库存监控、领用归还及维护保养。",
      icon: <Shield />,
      colorTheme: "slate",
      tags: ["全流程", "库存监控"],
    },
    {
      id: "video",
      category: "basic",
      title: "视频管理",
      description:
        "统一管理监控视频资源，支持历史录像回放、关键帧提取及云端存储。",
      icon: <Video />,
      colorTheme: "violet",
      tags: ["监控调阅", "录像回放"],
    },
    {
      id: "alarm",
      category: "basic",
      title: "警情档案",
      description:
        "实时接入报警信息，提供警情分级、处置流程跟踪及多维数据分析。",
      icon: <Siren />,
      colorTheme: "red",
      tags: ["实时接警", "全流程闭环"],
    },

    // System Management Category
    {
      id: "system-settings",
      category: "system",
      title: "系统设置",
      description:
        "配置平台基础参数、用户权限策略及全局运行规则。",
      icon: <Sliders />,
      colorTheme: "gray",
      tags: ["参数配置", "权限策略"],
    },
    {
      id: "system-maintenance",
      category: "system",
      title: "系统维护",
      description:
        "监控系统运行状态，提供日志审计、数据备份及故障诊断工具。",
      icon: <Wrench />,
      colorTheme: "gray",
      tags: ["运行监控", "日志审计"],
    },
    {
      id: "data-assets",
      category: "system",
      title: "数据资产",
      description:
        "汇聚全量警务数据资源，统一数据标准与生命周期管理，释放数据要素价值。",
      icon: <Database />,
      colorTheme: "cyan",
      tags: ["全量汇聚", "资产盘点"],
    },
    {
      id: "system-map",
      category: "system",
      title: "系统地图",
      description:
        "可视化展示平台系统架构全景，呈现各子系统间数据流向与依赖关系拓扑。",
      icon: <Network />,
      colorTheme: "purple",
      tags: ["架构全景", "拓扑视图"],
    },
  ] as const;

  return (
    <div className="w-full h-full flex flex-col bg-[#020617] relative overflow-hidden">
      {/* Background Ambient */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-900/10 blur-[120px] rounded-full pointer-events-none" />

      <WorkbenchHeader />

      <div className="flex-1 flex overflow-hidden w-full max-w-[1920px] mx-auto">
        
        <div className="flex-1 flex flex-col h-full overflow-hidden px-8 pt-8 pb-4">
          {/* Hero / Intro */}
          <div className="mb-8 shrink-0">
            <h2 className="text-3xl font-display font-bold text-white mb-2">
              轨交警务工作台
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl">
              集成勤务指挥、警情处置与资源管理核心模块，赋能实战效能提升。
            </p>
          </div>

          {/* Grid Area */}
          <div className="flex-1 overflow-y-auto pr-2 pb-10 scrollbar-thin scrollbar-thumb-slate-800">
              <div className="flex flex-col gap-10">
                {/* Scheduling Plan Section */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-blue-500 rounded-full"></span>
                    核心功能
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {allModules
                      .filter(
                        (m) => m.category === "scheduling",
                      )
                      .map((module) => (
                        <AssistantCard
                          key={module.id}
                          title={module.title}
                          description={module.description}
                          icon={module.icon}
                          colorTheme={module.colorTheme}
                          tags={[...module.tags]}
                          onClick={() => {
                            if (module.id === "scheduling") onNavigate?.("scheduling");
                            if (module.id === "task") onNavigate?.("dispatch");
                            if (module.id === "patrol") onNavigate?.("patrol");
                            if (module.id === "attendance") onNavigate?.("attendance");
                          }}
                        />
                      ))}
                  </div>
                </div>

                {/* Basic Resource Modeling Section */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-cyan-500 rounded-full"></span>
                    支撑功能
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {allModules
                      .filter((m) => m.category === "basic")
                      .map((module) => (
                        <AssistantCard
                          key={module.id}
                          title={module.title}
                          description={module.description}
                          icon={module.icon}
                          colorTheme={module.colorTheme}
                          tags={[...module.tags]}
                          onClick={() => {
                            if (module.id === "personnel") onNavigate?.("personnel");
                            if (module.id === "equipment") onNavigate?.("equipment");
                            if (module.id === "video") onNavigate?.("video");
                            if (module.id === "alarm") onNavigate?.("alarm");
                            if (module.id === "passenger") onNavigate?.("passenger");
                            if (module.id === "station") onNavigate?.("station-archive");
                          }}
                        />
                      ))}
                  </div>
                </div>

                {/* System Management Section */}
                <div>
                  <h3 className="text-lg font-semibold text-slate-300 mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-slate-500 rounded-full"></span>
                    系统管理
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {allModules
                      .filter((m) => m.category === "system")
                      .map((module) => (
                        <AssistantCard
                          key={module.id}
                          title={module.title}
                          description={module.description}
                          icon={module.icon}
                          colorTheme={module.colorTheme}
                          tags={[...module.tags]}
                          onClick={() => {
                            if (module.id === "data-assets") onNavigate?.("data-assets");
                            if (module.id === "system-map") onNavigate?.("system-map");
                          }}
                        />
                      ))}
                  </div>
                </div>
              </div>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-slate-800 flex justify-between text-xs text-slate-500">
              <span>
                © 2026 Shaoxing Metro AI Platform. All rights
                reserved.
              </span>
              <div className="flex gap-4">
                <a href="#" className="hover:text-slate-300">
                  技术支持
                </a>
                <a href="#" className="hover:text-slate-300">
                  操作手册
                </a>
                <a href="#" className="hover:text-slate-300">
                  反馈建议
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};