import React, { useState } from 'react';
import { PatrolSidebar } from '../organisms/patrol/PatrolSidebar';
import { PatrolMap } from '../organisms/patrol/PatrolMap';
import { PatrolRouteDetail } from '../organisms/patrol/PatrolRouteDetail';
import { PatrolRouteForm } from '../organisms/patrol/PatrolRouteForm';
import { PatrolPlanProps } from '../molecules/patrol/PatrolPlanCard';

// Mock Data
const MOCK_PLANS: PatrolPlanProps[] = [
    // 钱清站
    {
        id: '1',
        name: '巡逻线路1',
        status: 'active',
        teamName: '钱清站 · A组',
        progress: 60,
        completedPoints: 3,
        totalPoints: 5,
        startTime: '08:30',
        stationName: '钱清',
        shift: 'morning',
        requirements: `1. 重点检查消防设施是否完好，确保灭火器气压正常。
2. 留意可疑人员徘徊情况，对长时间逗留人员进行询问。
3. 确保所有应急通道畅通无阻，无杂物堆积。
4. 检查自动售票机区域是否存在异常广告张贴。
5. 遇到突发情况立即上报指挥中心 (Tel: 8000)。`
    },
    {
        id: '2',
        name: '巡逻线路2',
        status: 'completed',
        teamName: '钱清站 · 机动组',
        progress: 100,
        completedPoints: 4,
        totalPoints: 4,
        startTime: '07:30',
        stationName: '钱清',
        shift: 'morning',
        requirements: '重点关注早高峰客流秩序。'
    },
    {
        id: '3',
        name: '巡逻线路3',
        status: 'pending',
        teamName: '钱清站 · 安保队',
        progress: 0,
        completedPoints: 0,
        totalPoints: 6,
        startTime: '23:30',
        stationName: '钱清',
        shift: 'night',
        requirements: '夜间巡逻注意门窗关闭情况。'
    },

    // 绍兴北站 (Key Transport Hub)
    {
        id: '4',
        name: '巡逻线路4',
        status: 'active',
        teamName: '北站枢纽 · 特勤组',
        progress: 30,
        completedPoints: 2,
        totalPoints: 8,
        startTime: '10:00',
        stationName: '绍兴北站',
        shift: 'morning',
        requirements: '重点区域防爆检查。'
    },
    {
        id: '5',
        name: '巡逻线路5',
        status: 'warning',
        teamName: '北站枢纽 · 警犬队',
        progress: 45,
        completedPoints: 3,
        totalPoints: 7,
        startTime: '16:00',
        stationName: '绍兴北站',
        shift: 'afternoon',
        requirements: '配合警犬进行搜爆检查。'
    },
    
    // 中国轻纺城
    {
        id: '6',
        name: '巡逻线路6',
        status: 'pending',
        teamName: '轻纺城站 · 巡逻二组',
        progress: 0,
        completedPoints: 0,
        totalPoints: 5,
        startTime: '19:00',
        stationName: '中国轻纺城',
        shift: 'evening',
        requirements: '商铺关闭后的安全检查。'
    },

    // 奥体中心
    {
        id: '7',
        name: '巡逻线路7',
        status: 'pending',
        teamName: '奥体中心 · 应急分队',
        progress: 0,
        completedPoints: 0,
        totalPoints: 12,
        startTime: '18:00',
        stationName: '奥体中心',
        shift: 'evening',
        requirements: '赛事期间周边秩序维护。'
    }
];

const DEFAULT_ROUTE_QIANQING_MORNING = [
    { x: 0.21, y: 0.19 },
    { x: 0.24, y: 0.24 },
    { x: 0.34, y: 0.23 },
    { x: 0.56, y: 0.23 },
    { x: 0.70, y: 0.23 },
    { x: 0.75, y: 0.32 },
    { x: 0.85, y: 0.32 },
    { x: 0.85, y: 0.36 },
    { x: 0.63, y: 0.36 },
    { x: 0.26, y: 0.36 },
    { x: 0.13, y: 0.36 },
    { x: 0.14, y: 0.33 },
    { x: 0.23, y: 0.31 }
];

const DEFAULT_ROUTE_QIANQING_PEAK = [
    { x: 0.81, y: 0.18 },
    { x: 0.72, y: 0.27 },
    { x: 0.76, y: 0.35 },
    { x: 0.82, y: 0.37 },
    { x: 0.86, y: 0.39 },
    { x: 0.86, y: 0.62 },
    { x: 0.78, y: 0.75 },
    { x: 0.68, y: 0.86 },
    { x: 0.63, y: 0.93 },
    { x: 0.59, y: 0.93 },
    { x: 0.59, y: 0.75 },
    { x: 0.59, y: 0.63 },
    { x: 0.79, y: 0.62 },
    { x: 0.84, y: 0.60 },
    { x: 0.83, y: 0.40 }
];

export const PatrolManagementPage = () => {
    // State
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>('1');
    const [panelMode, setPanelMode] = useState<'detail' | 'create' | 'edit'>('detail');
    const [isMapEditing, setIsMapEditing] = useState(false);
    
    // Data Storage (Mock)
    const [plans, setPlans] = useState<PatrolPlanProps[]>(MOCK_PLANS);
    const [planRoutes, setPlanRoutes] = useState<Record<string, any[]>>({
        '1': DEFAULT_ROUTE_QIANQING_MORNING,
        '2': DEFAULT_ROUTE_QIANQING_PEAK
    });

    // Temp State for Creating/Editing
    const [tempRoutePoints, setTempRoutePoints] = useState<any[]>([]);

    // --- Actions ---

    const handleSelectPlan = (id: string) => {
        setSelectedPlanId(id);
        setPanelMode('detail');
        setIsMapEditing(false);
        setTempRoutePoints([]); // Clear temp
    };

    const handleAddRoute = () => {
        setSelectedPlanId(null);
        setPanelMode('create');
        setTempRoutePoints([]); // Start fresh
        setIsMapEditing(false); // Map not editing initially until requested
    };

    const handleEditPlan = () => {
        if (!selectedPlanId) return;
        setPanelMode('edit');
        // Initialize temp points from existing route
        const currentRoute = planRoutes[selectedPlanId] || [];
        setTempRoutePoints([...currentRoute]);
        setIsMapEditing(false);
    };

    const handleStartMapEdit = () => {
        setIsMapEditing(!isMapEditing); // Toggle
    };

    const handleRouteDrawingComplete = (points: any[]) => {
        setTempRoutePoints(points);
        setIsMapEditing(false);
    };

    const handleSavePlan = (formData: Partial<PatrolPlanProps>) => {
        if (panelMode === 'create') {
            // Create New Plan
            const newId = String(Date.now());
            const newPlan: PatrolPlanProps = {
                id: newId,
                name: formData.name || '未命名路线',
                status: 'pending', // Default status
                teamName: formData.teamName || '未指定',
                progress: 0,
                completedPoints: 0,
                totalPoints: tempRoutePoints.length,
                startTime: '00:00', // Default
                stationName: formData.stationName || '钱清',
                shift: formData.shift || 'morning',
                requirements: formData.requirements
            };

            setPlans(prev => [newPlan, ...prev]);
            setPlanRoutes(prev => ({
                ...prev,
                [newId]: tempRoutePoints
            }));

            // Switch to detail view of new plan
            setSelectedPlanId(newId);
            setPanelMode('detail');

        } else if (panelMode === 'edit' && selectedPlanId) {
            // Update Existing Plan
            setPlans(prev => prev.map(p => p.id === selectedPlanId ? { ...p, ...formData, totalPoints: tempRoutePoints.length } : p));
            setPlanRoutes(prev => ({
                ...prev,
                [selectedPlanId]: tempRoutePoints
            }));

            setPanelMode('detail');
        }
        
        setIsMapEditing(false);
    };

    const handleCancelForm = () => {
        if (panelMode === 'create') {
            // Revert to default selection or none
            if (plans.length > 0) {
                handleSelectPlan(plans[0].id);
            } else {
                setSelectedPlanId(null);
                setPanelMode('detail'); // or 'none'
            }
        } else {
            // Revert to detail view
            setPanelMode('detail');
        }
        setIsMapEditing(false);
    };

    // --- Computed ---

    const activePlan = selectedPlanId ? plans.find(p => p.id === selectedPlanId) : null;
    
    // Determine which points to show on map
    const displayPoints = (panelMode === 'create' || panelMode === 'edit')
        ? tempRoutePoints
        : (selectedPlanId ? (planRoutes[selectedPlanId] || []) : []);

    return (
        <div className="flex w-full h-full bg-[#020617] overflow-hidden">
            {/* Left Sidebar: Plans */}
            <PatrolSidebar 
                plans={plans} 
                selectedId={selectedPlanId} 
                onSelect={handleSelectPlan}
                onAddRoute={handleAddRoute}
            />

            {/* Center: Map */}
            <PatrolMap 
                activeRouteId={selectedPlanId} 
                stationName={panelMode === 'create' ? '钱清' : activePlan?.stationName} // Default to 钱清 for create
                isEditing={isMapEditing}
                existingPoints={displayPoints}
                onSaveRoute={handleRouteDrawingComplete}
                onCancelEdit={() => setIsMapEditing(false)}
            />

            {/* Right Drawer/Panel */}
            {panelMode === 'detail' && activePlan && (
                <PatrolRouteDetail 
                    plan={activePlan}
                    onClose={() => setPanelMode('detail')} // Close just stays in detail or selects nothing? Drawer assumes open.
                    onEdit={handleEditPlan}
                />
            )}

            {(panelMode === 'create' || panelMode === 'edit') && (
                <PatrolRouteForm
                    initialData={panelMode === 'edit' ? activePlan || undefined : undefined}
                    isMapEditing={isMapEditing}
                    onStartMapEdit={handleStartMapEdit}
                    onSave={handleSavePlan}
                    onCancel={handleCancelForm}
                />
            )}
        </div>
    );
};
