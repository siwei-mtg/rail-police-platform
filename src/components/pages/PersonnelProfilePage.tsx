import React, { useState } from 'react';
import { SharedOrgSidebar } from '../organisms/SharedOrgSidebar';
import { PersonnelMainContent } from '../organisms/personnel/PersonnelMainContent';
import { PersonnelDetailPanel } from '../organisms/personnel/PersonnelDetailPanel';
import { PersonnelEntryForm } from '../organisms/personnel/PersonnelEntryForm';
import { toast } from "sonner@2.0.3";
import { UserPlus, Upload } from 'lucide-react';
import { Button } from '../ui/button';

export const PersonnelProfilePage = () => {
    const [selectedDeptId, setSelectedDeptId] = useState<string>('bureau');
    const [selectedDeptName, setSelectedDeptName] = useState<string>('轨道分局');
    const [selectedPerson, setSelectedPerson] = useState<any | null>(null);
    const [isEntryFormOpen, setIsEntryFormOpen] = useState(false);

    // Handlers
    const handlePersonSelect = (person: any) => {
        setIsEntryFormOpen(false); // Close entry form if open
        setSelectedPerson(person);
    };

    const handleAddPersonnel = () => {
        setSelectedPerson(null); // Deselect person
        setIsEntryFormOpen(true);
    };

    const handleBatchImport = () => {
        // Mock functionality for now
        toast.success("已下载 Excel 导入模板", {
            description: "请填写后点击上传文件完成批量导入",
        });
    };

    const closeRightPanel = () => {
        setSelectedPerson(null);
        setIsEntryFormOpen(false);
    };

    const handleOrgSelect = (id: string, type: string, name: string) => {
        setSelectedDeptId(id);
        setSelectedDeptName(name);
        // In a real app, we would filter the list by this ID/Name
        // For now, PersonnelMainContent just shows the mock list
    };

    return (
        <div className="flex h-full w-full bg-[#020617] overflow-hidden relative animate-in fade-in duration-300">
            {/* Left: Organization Sidebar (280px fixed) */}
            <div className="w-[280px] shrink-0 border-r border-slate-800 relative z-20 h-full">
                <SharedOrgSidebar 
                    onSelect={handleOrgSelect} 
                    selectedId={selectedDeptId}
                    headerContent={
                        <div className="grid grid-cols-2 gap-3 mb-2">
                             <Button 
                                onClick={handleAddPersonnel}
                                className="bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-900/20 text-xs h-9"
                             >
                                 <UserPlus size={14} className="mr-2" />
                                 人员录入
                             </Button>
                             <Button 
                                onClick={handleBatchImport}
                                variant="outline"
                                className="border-slate-700 hover:bg-slate-800 text-slate-300 text-xs h-9"
                             >
                                 <Upload size={14} className="mr-2" />
                                 批量导入
                             </Button>
                        </div>
                    }
                />
            </div>

            {/* Center: Main Content */}
            <div className="flex-1 relative z-10 overflow-hidden">
                <PersonnelMainContent 
                    selectedDeptId={selectedDeptId} 
                    onPersonSelect={handlePersonSelect} 
                />
            </div>

            {/* Right: Fixed Sidebar Area (Conditional Content) */}
            
            {/* Case 1: Personnel Detail Panel */}
            <PersonnelDetailPanel 
                isOpen={!!selectedPerson} 
                person={selectedPerson} 
                onClose={closeRightPanel} 
            />

            {/* Case 2: Entry Form Panel */}
            <PersonnelEntryForm 
                isOpen={isEntryFormOpen} 
                onClose={closeRightPanel} 
            />

        </div>
    );
};
