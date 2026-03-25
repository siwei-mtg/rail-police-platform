import React, { useState, useMemo, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { Search, Camera, MonitorPlay, Info, LayoutGrid, Grid3x3, Grid2x2, Maximize2, MapPin, Server } from 'lucide-react';
import { cn } from '../ui/utils';
import { Badge } from '../ui/badge';
import { VideoFeedCard, VideoFeedData } from '../molecules/VideoFeedCard';
import { ResourceTreeNode } from '../molecules/ResourceTreeNode';
import { metroStationsData } from '../../data/shaoxing_metro_stations';

// --- Types ---
interface CameraNode {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'warning';
  type: 'dome' | 'fixed' | 'ptz';
  tags?: string[];
  ip?: string;
  resolution?: string;
  url?: string;
}

interface AreaNode {
  id: string;
  name: string;
  cameras: CameraNode[];
}

interface StationNode {
  id: string;
  name: string;
  areas: AreaNode[];
}

interface LineNode {
  id: string;
  name: string;
  stations: StationNode[];
}

// --- Constants & Data ---
const IMAGE_POOL = [
  'https://images.unsplash.com/photo-1558910034-2145cd06626f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1761384030000-02d12aa0aeca?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1729834800918-94327546f0f6?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1668586489249-5acde02d0429?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1583003993069-875e83efe637?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1702362913605-ebf93660ca94?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1736774341582-a6bda01fa840?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1615592315136-598868a2bddf?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1706983075197-d98fd3ca59ba?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1762884820877-2c6b90bea2ea?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1763014456115-bc8cc65f2965?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1663548661423-b508539b8b5e?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1517502886367-e40d255787f7?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1679227917271-f15d56879782?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1635484868888-f29fe141733a?auto=format&fit=crop&w=800&q=80',
];

// Helper to assign images cyclically
const getImg = (idx: number) => IMAGE_POOL[idx % IMAGE_POOL.length];

const MOCK_TREE_DATA: LineNode[] = (() => {
  const line1Stations: StationNode[] = [];
  const line2Stations: StationNode[] = [];
  
  metroStationsData.features.forEach((feature, index) => {
     const name = feature.properties.name;
     const id = feature.properties.id.toString();
     
     const areas: AreaNode[] = [
        {
          id: `area-${id}-platform`,
          name: '站台层',
          cameras: [
            { id: `cam-${id}-1`, name: '上行站台全景', status: 'online', type: 'fixed', tags: ['站台', '大流量'], ip: `192.168.1.${100+index}`, resolution: '4K', url: getImg(index) },
            { id: `cam-${id}-2`, name: '下行站台全景', status: index % 5 === 0 ? 'warning' : 'online', type: 'fixed', tags: ['站台'], ip: `192.168.1.${200+index}`, resolution: '4K', url: getImg(index+1) },
            { id: `cam-${id}-3`, name: '屏蔽门', status: 'online', type: 'fixed', tags: ['站台'], ip: `192.168.1.${300+index}`, resolution: '1080P', url: getImg(index+2) }
          ]
        },
        {
          id: `area-${id}-hall`,
          name: '站厅层',
          cameras: [
             { id: `cam-${id}-4`, name: '安检口球机', status: 'online', type: 'dome', tags: ['安检', '大流量'], ip: `192.168.2.${100+index}`, resolution: '1080P', url: getImg(index+3) },
             { id: `cam-${id}-5`, name: '闸机通道', status: 'online', type: 'fixed', tags: ['出入口', '大流量'], ip: `192.168.2.${200+index}`, resolution: '1080P', url: getImg(index+4) }
          ]
        },
        {
          id: `area-${id}-exit`,
          name: '出入口',
          cameras: [
             { id: `cam-${id}-6`, name: 'A口外', status: Math.random() > 0.8 ? 'offline' : 'online', type: 'ptz', tags: ['出入口'], ip: `192.168.3.${100+index}`, resolution: '1080P', url: getImg(index+5) }
          ]
        }
     ];

     const stationNode: StationNode = {
        id: `st-${id}`,
        name: name,
        areas: areas
     };

     if (index < 25) { 
       line1Stations.push(stationNode);
     } else {
       line2Stations.push(stationNode);
     }
  });

  return [
    { id: 'line-1', name: '1号线', stations: line1Stations },
    { id: 'line-2', name: '2号线', stations: line2Stations }
  ];
})();

const AVAILABLE_TAGS = ['大流量', '换乘点', '电梯', '出入口', '站台', '安检'];

// --- Helpers ---

// Helper to collect all cameras from any node level
const collectCameras = (node: any): CameraNode[] => {
  if (node.stations) { // LineNode
    return node.stations.flatMap((st: any) => collectCameras(st));
  }
  if (node.areas) { // StationNode
    return node.areas.flatMap((ar: any) => collectCameras(ar));
  }
  if (node.cameras) { // AreaNode
    return node.cameras;
  }
  // CameraNode
  return [node];
};

// Helper to find a node by ID and return it + its type
const findNode = (id: string, data: LineNode[]): { node: any, type: 'line' | 'station' | 'area' | 'camera' } | null => {
  for (const line of data) {
    if (line.id === id) return { node: line, type: 'line' };
    for (const station of line.stations) {
      if (station.id === id) return { node: station, type: 'station' };
      for (const area of station.areas) {
        if (area.id === id) return { node: area, type: 'area' };
        for (const cam of area.cameras) {
          if (cam.id === id) return { node: cam, type: 'camera' };
        }
      }
    }
  }
  return null;
};

// --- Main Organism ---

export const AllCamerasModal = ({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void 
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null); // For Filtering (Tree)
  const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null); // For Details Panel
  
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    // Default expand Line 1
    const line1 = MOCK_TREE_DATA.find(l => l.id === 'line-1');
    if (line1) {
      initial.add(line1.id);
      // Expand first station
      if (line1.stations.length > 0) {
        const firstStation = line1.stations[0];
        initial.add(firstStation.id);
        // Expand all areas of the first station (Level after Station)
        firstStation.areas.forEach(area => initial.add(area.id));
      }
    }
    return initial;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [gridSize, setGridSize] = useState<1 | 4 | 9 | 16 | 25>(9);
  
  // Derived state for Details Panel - based on selectedDetailId
  const selectedCameraDetails = useMemo(() => {
    if (!selectedDetailId) return null;
    const result = findNode(selectedDetailId, MOCK_TREE_DATA);
    if (result && result.type === 'camera') {
      return result.node as CameraNode;
    }
    return null;
  }, [selectedDetailId]);

  const toggleNode = (id: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedNodes(newExpanded);
  };

  const handleSelect = (id: string) => {
    // Tree Selection Logic
    if (selectedNodeId === id) {
        setSelectedNodeId(null); 
        setSelectedDetailId(null);
    } else {
        setSelectedNodeId(id);
        
        // If selecting a specific camera in the tree, also show its details
        const result = findNode(id, MOCK_TREE_DATA);
        if (result && result.type === 'camera') {
            setSelectedDetailId(id);
        } else {
            // If selecting a group (Line/Station), clear specific details
            setSelectedDetailId(null);
        }
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Filter Logic (for Tree)
  const filteredTree = useMemo(() => {
    if (!searchQuery && selectedTags.length === 0) return MOCK_TREE_DATA;

    // Deep clone and filter
    const filterLine = (line: LineNode): LineNode | null => {
      const filteredStations = line.stations.map(filterStation).filter(Boolean) as StationNode[];
      if (filteredStations.length > 0) {
        return { ...line, stations: filteredStations };
      }
      return null;
      };

    const filterStation = (station: StationNode): StationNode | null => {
      const filteredAreas = station.areas.map(filterArea).filter(Boolean) as AreaNode[];
      if (filteredAreas.length > 0) {
        return { ...station, areas: filteredAreas };
      }
      return null;
    };

    const filterArea = (area: AreaNode): AreaNode | null => {
      const filteredCameras = area.cameras.filter(cam => {
        const matchSearch = !searchQuery || cam.name.toLowerCase().includes(searchQuery.toLowerCase()) || cam.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchTags = selectedTags.length === 0 || (cam.tags && cam.tags.some(t => selectedTags.includes(t)));
        return matchSearch && matchTags;
      });

      if (filteredCameras.length > 0) {
        return { ...area, cameras: filteredCameras };
      }
      return null;
    };

    return MOCK_TREE_DATA.map(filterLine).filter(Boolean) as LineNode[];
  }, [searchQuery, selectedTags]);

  // Compute Displayed Feeds based on selection AND tags/search
  const displayedFeeds = useMemo(() => {
    let cameras: CameraNode[] = [];
    
    // 1. Determine base scope (Selected Node or All)
    if (selectedNodeId) {
      const result = findNode(selectedNodeId, MOCK_TREE_DATA);
      if (result) {
        cameras = collectCameras(result.node);
      }
    } else {
      // If nothing selected, show all
      cameras = MOCK_TREE_DATA.flatMap(line => collectCameras(line));
    }

    // 2. Filter by Search Query
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      cameras = cameras.filter(cam => 
        cam.name.toLowerCase().includes(lowerQuery) || 
        cam.id.toLowerCase().includes(lowerQuery)
      );
    }

    // 3. Filter by Selected Tags
    if (selectedTags.length > 0) {
      cameras = cameras.filter(cam => 
        cam.tags && cam.tags.some(tag => selectedTags.includes(tag))
      );
    }

    // Shuffle results to show variety, especially when results > grid size
    // This ensures we don't just see the first few cameras (e.g. only Platform ones)
    for (let i = cameras.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cameras[i], cameras[j]] = [cameras[j], cameras[i]];
    }

    // Map to VideoFeedData
    return cameras.map(cam => ({
      id: cam.id,
      location: cam.name, 
      url: cam.url || IMAGE_POOL[0],
      status: (cam.status === 'online' ? 'normal' : 'warning') as 'normal' | 'warning',
      timestamp: new Date().toLocaleTimeString()
    }));
  }, [selectedNodeId, searchQuery, selectedTags]);

  // Render Tree
  const renderTree = () => {
    if (filteredTree.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-10 text-slate-500 gap-2">
          <Search className="w-8 h-8 opacity-30" />
          <span className="text-xs">未找到相关监控资源</span>
        </div>
      );
    }

    return (
      <div className="flex flex-col pb-4">
        {filteredTree.map(line => (
          <ResourceTreeNode
            key={line.id}
            label={line.name}
            level={0}
            isOpen={expandedNodes.has(line.id)}
            onToggle={() => toggleNode(line.id)}
            onSelect={() => handleSelect(line.id)}
            isActive={selectedNodeId === line.id}
            icon={LayoutGrid}
            matchCount={collectCameras(line).length}
          >
            {line.stations.map(station => (
              <ResourceTreeNode
                key={station.id}
                label={station.name}
                level={1}
                isOpen={expandedNodes.has(station.id)}
                onToggle={() => toggleNode(station.id)}
                onSelect={() => handleSelect(station.id)}
                isActive={selectedNodeId === station.id}
                icon={MapPin}
                matchCount={collectCameras(station).length}
              >
                {station.areas.map(area => (
                  <ResourceTreeNode
                    key={area.id}
                    label={area.name}
                    level={2}
                    isOpen={expandedNodes.has(area.id)}
                    onToggle={() => toggleNode(area.id)}
                    onSelect={() => handleSelect(area.id)}
                    isActive={selectedNodeId === area.id}
                    icon={LayoutGrid}
                    matchCount={collectCameras(area).length}
                  >
                    {area.cameras.map(cam => (
                      <ResourceTreeNode
                        key={cam.id}
                        label={cam.name}
                        level={3}
                        isActive={selectedNodeId === cam.id}
                        onSelect={() => handleSelect(cam.id)}
                        icon={Camera}
                      />
                    ))}
                  </ResourceTreeNode>
                ))}
              </ResourceTreeNode>
            ))}
          </ResourceTreeNode>
        ))}
      </div>
    );
  };

  // Grid Cols Class
  const getGridClass = (size: number) => {
    switch (size) {
      case 1: return "grid-cols-1 grid-rows-1";
      case 4: return "grid-cols-2 grid-rows-2";
      case 9: return "grid-cols-3 grid-rows-3";
      case 16: return "grid-cols-4 grid-rows-4";
      case 25: return "grid-cols-5 grid-rows-5";
      default: return "grid-cols-3 grid-rows-3";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-none sm:max-w-none w-screen h-screen flex flex-col p-0 gap-0 bg-[#020617] backdrop-blur-none border-0 overflow-hidden shadow-none rounded-none sm:rounded-none">
        <DialogHeader className="px-4 py-3 border-b border-cyan-900/30 bg-[#0f172a]/50 flex-shrink-0 flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-2">
            <MonitorPlay className="w-5 h-5 text-cyan-400" />
            <DialogTitle className="font-bold text-cyan-400 tracking-widest uppercase text-base">全部视频监控</DialogTitle>
            <DialogDescription className="sr-only">
              全部视频监控窗口，包含资源树、多屏播放器和设备详情。
            </DialogDescription>
            <div className="h-4 w-px bg-cyan-900/50 mx-2" />
            <span className="text-xs font-mono text-slate-400">
              当前展示: <span className="text-cyan-400">{displayedFeeds.length}</span> <span className="text-slate-600">/</span> 总数: {MOCK_TREE_DATA.reduce((acc, l) => acc + collectCameras(l).length, 0)}
            </span>
          </div>
          
          {/* Grid View Selector */}
          <div className="flex items-center bg-slate-900/50 rounded border border-slate-800 p-0.5">
             {[1, 4, 9, 16, 25].map(size => (
               <button
                 key={size}
                 onClick={() => setGridSize(size as any)}
                 className={cn(
                   "w-7 h-7 flex items-center justify-center rounded text-slate-500 hover:text-cyan-400 transition-colors",
                   gridSize === size && "bg-cyan-950/50 text-cyan-400 shadow-sm"
                 )}
                 title={`${size} 画面`}
               >
                 {size === 1 && <Maximize2 className="w-3.5 h-3.5" />}
                 {size === 4 && <Grid2x2 className="w-3.5 h-3.5" />}
                 {size === 9 && <Grid3x3 className="w-3.5 h-3.5" />}
                 {size === 16 && <LayoutGrid className="w-3.5 h-3.5" />}
                 {size === 25 && <span className="text-[9px] font-bold">25</span>}
               </button>
             ))}
          </div>
        </DialogHeader>
        
        <div className="flex flex-1 min-h-0">
          {/* Left Column: Resource Tree */}
          <div className="w-[300px] flex flex-col border-r border-cyan-900/30 bg-[#020617]/30">
            <div className="p-3 space-y-3 border-b border-cyan-900/30 bg-[#0f172a]/20">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-cyan-700" />
                <Input 
                  placeholder="搜索线路/站点/摄像机..." 
                  className="pl-8 h-8 bg-[#020617] border-cyan-900/30 text-xs text-cyan-100 placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500/50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {AVAILABLE_TAGS.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={cn(
                      "text-[10px] px-2 py-0.5 rounded border transition-all duration-200 flex items-center gap-1",
                      selectedTags.includes(tag)
                        ? "bg-cyan-950/60 text-cyan-300 border-cyan-500/50" 
                        : "bg-[#0f172a] text-slate-500 border-slate-800 hover:border-cyan-900/50"
                    )}
                  >
                     <span className={cn("w-1 h-1 rounded-full bg-current opacity-50", selectedTags.includes(tag) ? "bg-cyan-400" : "bg-slate-500")} />
                     {tag}
                  </button>
                ))}
              </div>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2">
                {renderTree()}
              </div>
            </ScrollArea>
          </div>

          {/* Middle Column: Grid Player */}
          <div className="flex-1 bg-black/80 p-3 flex flex-col gap-4 relative min-w-0">
             <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(30,41,59,0.1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
             
            <div className={cn("grid flex-1 gap-2 relative z-10 min-h-0", getGridClass(gridSize))}>
              {displayedFeeds.length > 0 ? (
                displayedFeeds.slice(0, gridSize).map((feed, i) => (
                  <VideoFeedCard 
                    key={feed.id} 
                    data={feed} 
                    index={i} 
                    onClick={() => setSelectedDetailId(feed.id)}
                    isSelected={selectedDetailId === feed.id}
                  />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center text-slate-500 gap-4">
                  <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800">
                    <Camera className="w-8 h-8 opacity-20" />
                  </div>
                  <span className="text-sm">该区域暂无视频信号</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Business Support Panel */}
          <div className="w-[320px] border-l border-cyan-900/30 bg-[#020617]/50 flex flex-col backdrop-blur-sm">
            <div className="p-3 border-b border-cyan-900/30 bg-[#0f172a]/20">
              <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
                <Info className="w-3.5 h-3.5" />
                设备详情
              </h3>
            </div>
            
            <div className="p-4 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
              {selectedCameraDetails ? (
                <>
                  <div className="space-y-4">
                    <div className="aspect-video bg-black rounded border border-slate-800 overflow-hidden relative">
                       <img 
                          src={selectedCameraDetails.url || IMAGE_POOL[0]}
                          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500"
                          alt="Preview"
                        />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
                       <div className="absolute bottom-2 left-2 text-white font-mono text-xs">LIVE PREVIEW</div>
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-cyan-100">{selectedCameraDetails.name}</h4>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className={cn("h-5 text-[10px] px-1.5 border-0 bg-opacity-20", selectedCameraDetails.status === 'online' ? "bg-emerald-900 text-emerald-400" : "bg-red-900 text-red-400")}>
                            {selectedCameraDetails.status === 'online' ? '在线运行' : '离线/故障'}
                        </Badge>
                        <span className="text-[10px] font-mono text-slate-500">ID: {selectedCameraDetails.id}</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-0.5 border border-slate-800 rounded bg-[#0f172a]/30 p-2">
                    <div className="flex justify-between text-sm"><span className="text-slate-500">设备类型</span><span className="text-slate-300">{selectedCameraDetails.type}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-slate-500">IP地址</span><span className="text-slate-300">{selectedCameraDetails.ip}</span></div>
                    <div className="flex justify-between text-sm"><span className="text-slate-500">分辨率</span><span className="text-slate-300">{selectedCameraDetails.resolution}</span></div>
                    {selectedCameraDetails.tags && (
                      <div className="flex justify-between text-sm pt-2 mt-2 border-t border-slate-800">
                        <span className="text-slate-500">标签</span>
                        <div className="flex gap-1">
                          {selectedCameraDetails.tags.map(t => (
                            <span key={t} className="text-[10px] bg-slate-800 text-slate-400 px-1 rounded">{t}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-3 bg-cyan-950/20 border border-cyan-900/30 rounded text-xs text-cyan-200/70 leading-relaxed">
                    <div className="flex items-center gap-2 mb-2 font-bold text-cyan-400">
                      <Server className="w-3 h-3" /> 智能分析
                    </div>
                    当前画面未检测到异常行为。人流密度正常，无滞留人员。
                  </div>
                </>
              ) : (
                <div className="h-[300px] flex flex-col items-center justify-center text-slate-600 text-sm gap-3 opacity-60">
                  <Camera className="w-8 h-8 opacity-50" />
                  <span className="text-center px-4">请点击网格中的画面或左侧摄像机节点<br/><span className="text-xs text-slate-700">查看设备详细信息</span></span>
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};