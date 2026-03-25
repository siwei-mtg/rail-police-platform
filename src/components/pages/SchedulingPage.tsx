import React, { useState, useEffect } from 'react';
import { ScheduleHeader } from '../organisms/scheduling/ScheduleHeader';
import { ScheduleLeftSidebar } from '../organisms/scheduling/ScheduleLeftSidebar';
import { ScheduleRightSidebar } from '../organisms/scheduling/ScheduleRightSidebar';
import { ScheduleBoard } from '../organisms/scheduling/ScheduleBoard';
import { AutoScheduleModal } from '../organisms/scheduling/AutoScheduleModal';
import { toast } from 'sonner@2.0.3';
import { INITIAL_TEMPLATES, PostTemplate, ScheduleRow, ShiftItem, ScheduleSlot, getTemplatesForStation, hydrateAutoSchedule } from '../organisms/scheduling/data';

export const SchedulingPage = () => {
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [selectedRowId, setSelectedRowId] = useState<string | null>(null);
  const [selectedTemplateShift, setSelectedTemplateShift] = useState<{shift: ShiftItem, postName: string, variantName: string} | null>(null);
  const [creationContext, setCreationContext] = useState<{postName: string, variantName: string} | null>(null);
  const [isAutoScheduleModalOpen, setIsAutoScheduleModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentStation, setCurrentStation] = useState('城市广场');
  
  // Data State lifted up
  const [templates, setTemplates] = useState<PostTemplate[]>(INITIAL_TEMPLATES);
  const [rows, setRows] = useState<ScheduleRow[]>([]);

  // 切换站点时重新加载该站点的岗位模板，并清空排班行
  useEffect(() => {
    const stationTemplates = getTemplatesForStation(currentStation);
    setTemplates(stationTemplates);
    setRows([]);
    setSelectedSlotId(null);
    setSelectedRowId(null);
    setSelectedTemplateShift(null);
    setCreationContext(null);
  }, [currentStation]);
  
  // Default to Feb 5, 2026 (Thursday)
  const [currentDate, setCurrentDate] = useState(new Date('2026-02-05T12:00:00'));
  const [weekDays, setWeekDays] = useState<string[]>([]);
  const [dateDisplay, setDateDisplay] = useState('');

  const handleSlotSelect = (slotId: string) => {
    setSelectedSlotId(slotId === selectedSlotId ? null : slotId);
    if (selectedRowId) setSelectedRowId(null);
    if (selectedTemplateShift) setSelectedTemplateShift(null);
    if (creationContext) setCreationContext(null);
  };

  const handleRowSelect = (rowId: string) => {
    setSelectedRowId(rowId === selectedRowId ? null : rowId);
    if (selectedSlotId) setSelectedSlotId(null);
    if (selectedTemplateShift) setSelectedTemplateShift(null);
    if (creationContext) setCreationContext(null);
  };

  const handleEditTemplateShift = (shift: ShiftItem, postName: string, variantName: string) => {
    setSelectedTemplateShift({ shift, postName, variantName });
    setSelectedSlotId(null);
    setSelectedRowId(null);
    setCreationContext(null);
  };

  const handleAddTemplateShift = (postName: string, variantName: string) => {
    setCreationContext({ postName, variantName });
    setSelectedSlotId(null);
    setSelectedRowId(null);
    setSelectedTemplateShift(null);
  };

  const handleSaveNewShift = (shiftData: Partial<ShiftItem>) => {
     if (!creationContext) return;
     const { postName, variantName } = creationContext;

     const newShift: ShiftItem = {
         id: `shift-${Date.now()}`,
         name: shiftData.name || 'New Shift',
         timeRange: shiftData.timeRange || '08:00-16:00',
         type: shiftData.type || 'morning',
         color: shiftData.color,
         texture: shiftData.texture
     };

     setTemplates(prev => prev.map(template => {
         if (template.name !== postName) return template;
         return {
             ...template,
             variants: template.variants.map(variant => {
                 if (variant.name !== variantName) return variant;
                 return {
                     ...variant,
                     shifts: [...variant.shifts, newShift]
                 };
             })
         };
     }));
     setCreationContext(null);
  };

  const handleUpdateTemplateShift = (shiftId: string, updates: Partial<ShiftItem>) => {
    setTemplates(prev => prev.map(template => ({
        ...template,
        variants: template.variants.map(variant => ({
            ...variant,
            shifts: variant.shifts.map(shift => shift.id === shiftId ? { ...shift, ...updates } : shift)
        }))
    })));
    
    // Update local selection state if it matches
    if (selectedTemplateShift?.shift.id === shiftId) {
        setSelectedTemplateShift(prev => prev ? { ...prev, shift: { ...prev.shift, ...updates } } : null);
    }
  };

  const getSelectedData = () => {
    if (creationContext) {
        return {
            type: 'creation' as const,
            postName: creationContext.postName,
            variantName: creationContext.variantName
        };
    }
    if (selectedTemplateShift) {
        return { 
            type: 'template-shift' as const, 
            data: selectedTemplateShift.shift, 
            postName: selectedTemplateShift.postName, 
            variantName: selectedTemplateShift.variantName 
        };
    }
    if (selectedSlotId) {
        for (const row of rows) {
            const slot = row.slots.find(s => s.id === selectedSlotId);
            if (slot) {
                return { type: 'slot' as const, data: slot, parentRow: row };
            }
        }
    }
    if (selectedRowId) {
        const row = rows.find(r => r.id === selectedRowId);
        if (row) {
            return { type: 'row' as const, data: row };
        }
    }
    return null;
  };

  const selection = getSelectedData();

  // --- Row Management Actions ---

  const handleAddRow = () => {
    const newRowId = `row-${Date.now()}`;
    const existingCount = rows.filter(r => r.name.startsWith('岗位需求')).length;
    const newRow: ScheduleRow = {
        id: newRowId,
        name: `岗位需求 ${existingCount + 1}`,
        required: 1, // Default required count to 1 to match auto-generated rows
        type: 'post',
        postCategory: {
            name: '待定岗位',
            color: '#64748b' // Slate-500
        },
        slots: Array(7).fill(null).map((_, i) => ({
            id: `${newRowId}-${i}`,
            timeLabel: '空位',
            status: 'empty',
            shiftType: 'off'
        }))
    };
    setRows(prev => {
        const updated = [...prev, newRow];
        // Keep sorted
        return updated.sort((a, b) => {
            const catA = a.postCategory?.name || '';
            const catB = b.postCategory?.name || '';
            if (catA && !catB) return -1;
            if (!catA && catB) return 1;
            if (!catA && !catB) return 0;
            return catA.localeCompare(catB);
        });
    });
  };

  const handleUpdateRow = (rowId: string, updates: Partial<ScheduleRow>) => {
    setRows(prev => prev.map(row => row.id === rowId ? { ...row, ...updates } : row));
  };

  const handleUpdateSlot = (rowId: string, slotId: string, updates: Partial<ScheduleSlot>) => {
    setRows(prev => prev.map(row => {
        if (row.id !== rowId) return row;
        return {
            ...row,
            slots: row.slots.map(slot => slot.id === slotId ? { ...slot, ...updates } : slot)
        };
    }));
  };

  const handleDeleteRow = (rowId: string) => {
    setRows(prev => prev.filter(row => row.id !== rowId));
  };

  const handleDropShift = (rowId: string, slotId: string, shift: ShiftItem) => {
    setRows(prevRows => {
        const updatedRows = prevRows.map(row => {
            if (row.id !== rowId) return row;
            
            // Determine category color based on name (simple hash-like logic)
            const getCategoryColor = (name: string) => {
                if (name.includes('处警')) return '#f59e0b'; // Amber for Patrol
                if (name.includes('视频')) return '#3b82f6'; // Blue for Video
                if (name.includes('武装')) return '#ef4444'; // Red for Armed
                if (name.includes('安检')) return '#10b981'; // Emerald for Security
                return '#6366f1'; // Indigo default
            };
    
            const newCategory = shift.postName ? {
                name: shift.postName,
                color: getCategoryColor(shift.postName)
            } : row.postCategory;
    
            return {
                ...row,
                postCategory: newCategory,
                slots: row.slots.map(slot => {
                    if (slot.id === slotId) {
                        return {
                            ...slot,
                            timeLabel: shift.categoryName ? `${shift.categoryName} ${shift.name}` : shift.name,
                            shiftTime: shift.timeRange,
                            shiftType: shift.type === 'morning' ? 'day' : 
                                       shift.type === 'noon' ? 'middle' : 
                                       shift.type === 'evening' ? 'night' : 
                                       shift.type === 'night' ? 'night' : 'off',
                            status: 'pending',
                            customColor: shift.color,
                            customTexture: shift.texture,
                            iconType: shift.type
                        };
                    }
                    return slot;
                })
            };
        });

        // Stable sort to group by category while preserving relative order of same-category items
        return [...updatedRows].sort((a, b) => {
            const catA = a.postCategory?.name || '';
            const catB = b.postCategory?.name || '';
            
            // If categories are same, keep original order (index check not needed if sort is stable in JS engine, but V8 is stable)
            // If we want to strictly group "defined categories" before "undefined":
            if (catA && !catB) return -1;
            if (!catA && catB) return 1;
            if (!catA && !catB) return 0;
            
            return catA.localeCompare(catB);
        });
    });
  };

  const handleMoveRow = (dragIndex: number, hoverIndex: number) => {
    setRows(prevRows => {
      const newRows = [...prevRows];
      const [draggedRow] = newRows.splice(dragIndex, 1);
      newRows.splice(hoverIndex, 0, draggedRow);
      return newRows;
    });
  };


  const handleDeleteShift = (rowId: string, slotId: string) => {
    setRows(prevRows => prevRows.map(row => {
        if (row.id !== rowId) return row;
        return {
            ...row,
            slots: row.slots.map(slot => {
                if (slot.id === slotId) {
                    return {
                        ...slot,
                        timeLabel: '空位',
                        shiftTime: undefined,
                        status: 'empty',
                        shiftType: 'off',
                        customColor: undefined,
                        customTexture: undefined,
                        iconType: undefined,
                        assignedUser: undefined
                    };
                }
                return slot;
            })
        };
    }));
  };

  // --- Auto Schedule Logic ---

  const handleAutoSchedule = (selectedPostIds: string[]) => {
      // Find names for toast
      const selectedPosts = templates.filter(p => selectedPostIds.includes(p.id));
      
      if (selectedPosts.length === 0) {
        toast.error("请至少选择一个岗位");
        return;
      }

      const selectedNames = selectedPosts.map(p => p.name).join(', ');
      
      setIsGenerating(true);
      setIsAutoScheduleModalOpen(false);

      // Simulate calculation delay
      setTimeout(() => {
          const existingCount = rows.filter(r => r.name.startsWith('岗位需求')).length;

          // ── 优先从预置数据加载 ──
          const hydrated = hydrateAutoSchedule(currentStation, existingCount);
          if (hydrated) {
              setRows(prev => {
                  const allRows = [...prev, ...hydrated];
                  return allRows.sort((a, b) => {
                      const catA = a.postCategory?.name || '';
                      const catB = b.postCategory?.name || '';
                      if (catA && !catB) return -1;
                      if (!catA && catB) return 1;
                      if (!catA && !catB) return 0;
                      return catA.localeCompare(catB);
                  });
              });
              setIsGenerating(false);
              toast.success('排班生成完成', {
                  description: `已为 ${selectedNames} 加载预置智能排班方案（${hydrated.length} 行）`,
              });
              return;
          }

          // ── 无预置数据时回退到动态生成 ──
          // 三班倒循环：早→中→晚→休（4 天周期）
          // 每个班次类型(variant)独立分组，每组 4 行(偏移 0~3)确保每天全覆盖
          const SHIFT_CYCLE = [
              { label: '早班', time: '06:00-14:00', type: 'day',    icon: 'morning', color: '#f59e0b' },
              { label: '中班', time: '14:00-22:00', type: 'middle', icon: 'noon',    color: '#f97316' },
              { label: '晚班', time: '22:00-06:00', type: 'night',  icon: 'evening', color: '#6366f1' },
              { label: '休息', time: '全天',        type: 'off',    icon: 'off',     color: '#475569' },
          ];
          const CYCLE_LEN = SHIFT_CYCLE.length; // 4

          const getCategoryColor = (name: string) => {
              if (name.includes('处警')) return '#f59e0b';
              if (name.includes('视频')) return '#3b82f6';
              if (name.includes('武装')) return '#ef4444';
              if (name.includes('安检')) return '#10b981';
              return '#6366f1';
          };

          // 收集所有 variant，按岗位→班次类型顺序排列（同一类型连续）
          const allVariants: { post: typeof selectedPosts[0]; variantName: string }[] = [];
          selectedPosts.forEach(post => {
              post.variants.forEach(v => {
                  allVariants.push({ post, variantName: v.name });
              });
          });

          // 每个 variant 分配连续多周排班（LCM(4,7)/7 = 4 周），按组排列
          // 行 N 的周期偏移 = (N * 7) % CYCLE_LEN，保证行与行之间班次无缝衔接
          const WEEKS_PER_VARIANT = 4;
          let globalRowIdx = 0;
          const newRows: ScheduleRow[] = allVariants.flatMap(({ post, variantName }) => {
              const groupRows = Array.from({ length: WEEKS_PER_VARIANT }, (_, weekIdx) => {
                  const rowId = `auto-row-${post.id}-${globalRowIdx}-${Date.now()}`;
                  const cycleOffset = (weekIdx * 7) % CYCLE_LEN;
                  const row: ScheduleRow = {
                      id: rowId,
                      name: `岗位需求 ${existingCount + globalRowIdx + 1}`,
                      required: 1,
                      type: 'post',
                      postCategory: {
                          name: post.name,
                          color: getCategoryColor(post.name),
                      },
                      slots: Array.from({ length: 7 }, (_, dayIndex) => {
                          const cycleIndex = (cycleOffset + dayIndex) % CYCLE_LEN;
                          const shiftDef = SHIFT_CYCLE[cycleIndex];
                          return {
                              id: `${rowId}-${dayIndex}`,
                              timeLabel: shiftDef.type === 'off' ? '休息' : `${variantName} ${shiftDef.label}`,
                              shiftTime: shiftDef.time,
                              shiftType: shiftDef.type as any,
                              status: 'pending' as const,
                              customColor: shiftDef.color,
                              iconType: shiftDef.icon as any,
                          } as ScheduleSlot;
                      }),
                  };
                  globalRowIdx++;
                  return row;
              });
              return groupRows;
          });

          setRows(prev => [...prev, ...newRows]);
          
          setIsGenerating(false);
          toast.success('排班生成完成', {
              description: `已为 ${selectedNames} 动态生成 ${newRows.length} 行智能排班方案`,
          });
      }, 1500);
  };

  useEffect(() => {
    if (viewMode === 'week') {
      generateWeekData();
    } else {
      const dateStr = formatDate(currentDate);
      setWeekDays([`${dateStr} (${getDayName(currentDate)})`]);
      setDateDisplay(dateStr);
    }
  }, [currentDate, viewMode]);

  const generateWeekData = () => {
    // Calculate Monday of the current week
    const day = currentDate.getDay(); // 0 (Sun) to 6 (Sat)
    const diff = currentDate.getDate() - day + (day === 0 ? -6 : 1); // adjust when day is sunday
    const monday = new Date(currentDate);
    monday.setDate(diff);

    const newWeekDays: string[] = [];
    const endDate = new Date(monday);
    endDate.setDate(monday.getDate() + 6);

    for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        newWeekDays.push(`${formatDate(d)} (${getDayName(d)})`);
    }

    setWeekDays(newWeekDays);
    setDateDisplay(`${formatDate(monday)} - ${formatDate(endDate)}`);
  };

  const formatDate = (date: Date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const getDayName = (date: Date) => {
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    return days[date.getDay()];
  };

  const handleCloseDetails = () => {
    setSelectedSlotId(null);
    setSelectedRowId(null);
    setSelectedTemplateShift(null);
    setCreationContext(null);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden">
      {/* 1. Header */}
      <ScheduleHeader 
        viewMode={viewMode} 
        onViewModeChange={setViewMode}
        dateDisplay={dateDisplay}
        onAutoScheduleClick={() => setIsAutoScheduleModalOpen(true)}
        currentStation={currentStation}
        onStationChange={(station) => setCurrentStation(station.name)}
      />

      {/* 2. Main Workspace */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Left: Resources (Posts & Rules) */}
        <ScheduleLeftSidebar 
            templates={templates} 
            onUpdateTemplates={setTemplates} 
            onEditTemplateShift={handleEditTemplateShift}
            onAddTemplateShift={handleAddTemplateShift}
        />

        {/* Center: The Board */}
        <ScheduleBoard 
            rows={rows}
            days={weekDays}
            onSlotSelect={handleSlotSelect}
            selectedRowId={selectedRowId}
            onAddRow={handleAddRow}
            onUpdateRow={handleUpdateRow}
            onDeleteRow={handleDeleteRow}
            onDropShift={handleDropShift}
            onDeleteShift={handleDeleteShift}
            isGenerating={isGenerating}
            onMoveRow={handleMoveRow}
        />

        {/* Right: Details Panel (Drawer) */}
        <ScheduleRightSidebar 
            selection={selection}
            onClose={handleCloseDetails}
            onUpdateRow={handleUpdateRow}
            onUpdateSlot={handleUpdateSlot}
            onUpdateTemplateShift={handleUpdateTemplateShift}
            onCreateShift={handleSaveNewShift}
        />
        
      </div>

      {/* Auto Schedule Modal */}
      <AutoScheduleModal 
        isOpen={isAutoScheduleModalOpen}
        onClose={() => setIsAutoScheduleModalOpen(false)}
        onConfirm={handleAutoSchedule}
        availablePosts={templates}
      />
    </div>
  );
};