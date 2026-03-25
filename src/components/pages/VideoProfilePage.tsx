import React, { useState, useMemo } from 'react';
import { MonitorPlay, LayoutGrid, Grid3x3, Grid2x2, Maximize2 } from 'lucide-react';
import { cn } from '../ui/utils';
import { CameraSidebar } from '../organisms/video/CameraSidebar';
import { VideoGrid } from '../organisms/video/VideoGrid';
import { CameraDetailPanel } from '../organisms/video/CameraDetailPanel';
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
                    { id: `cam-${id}-1`, name: '上行站台全景', status: 'online', type: 'fixed', tags: ['站台', '大流量'], ip: `192.168.1.${100 + index}`, resolution: '4K', url: getImg(index) },
                    { id: `cam-${id}-2`, name: '下行站台全景', status: index % 5 === 0 ? 'warning' : 'online', type: 'fixed', tags: ['站台'], ip: `192.168.1.${200 + index}`, resolution: '4K', url: getImg(index + 1) },
                    { id: `cam-${id}-3`, name: '屏蔽门', status: 'online', type: 'fixed', tags: ['站台'], ip: `192.168.1.${300 + index}`, resolution: '1080P', url: getImg(index + 2) }
                ]
            },
            {
                id: `area-${id}-hall`,
                name: '站厅层',
                cameras: [
                    { id: `cam-${id}-4`, name: '安检口球机', status: 'online', type: 'dome', tags: ['安检', '大流量'], ip: `192.168.2.${100 + index}`, resolution: '1080P', url: getImg(index + 3) },
                    { id: `cam-${id}-5`, name: '闸机通道', status: 'online', type: 'fixed', tags: ['出入口', '大流量'], ip: `192.168.2.${200 + index}`, resolution: '1080P', url: getImg(index + 4) }
                ]
            },
            {
                id: `area-${id}-exit`,
                name: '出入口',
                cameras: [
                    { id: `cam-${id}-6`, name: 'A口外', status: Math.random() > 0.8 ? 'offline' : 'online', type: 'ptz', tags: ['出入口'], ip: `192.168.3.${100 + index}`, resolution: '1080P', url: getImg(index + 5) }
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
const collectCameras = (node: any): CameraNode[] => {
    if (node.stations) return node.stations.flatMap((st: any) => collectCameras(st));
    if (node.areas) return node.areas.flatMap((ar: any) => collectCameras(ar));
    if (node.cameras) return node.cameras;
    return [node];
};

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

// --- Page Component ---
export const VideoProfilePage = () => {
    const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
    const [selectedDetailId, setSelectedDetailId] = useState<string | null>(null);
    const [expandedNodes, setExpandedNodes] = useState<Set<string>>(() => {
        const initial = new Set<string>();
        const line1 = MOCK_TREE_DATA.find(l => l.id === 'line-1');
        if (line1) {
            initial.add(line1.id);
            if (line1.stations.length > 0) {
                const firstStation = line1.stations[0];
                initial.add(firstStation.id);
                firstStation.areas.forEach(area => initial.add(area.id));
            }
        }
        return initial;
    });
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [gridSize, setGridSize] = useState<1 | 4 | 9 | 16 | 25>(9);

    const toggleNode = (id: string) => {
        const newExpanded = new Set(expandedNodes);
        if (newExpanded.has(id)) newExpanded.delete(id);
        else newExpanded.add(id);
        setExpandedNodes(newExpanded);
    };

    const handleSelect = (id: string) => {
        if (selectedNodeId === id) {
            setSelectedNodeId(null);
            setSelectedDetailId(null);
        } else {
            setSelectedNodeId(id);
            const result = findNode(id, MOCK_TREE_DATA);
            if (result && result.type === 'camera') {
                setSelectedDetailId(id);
            } else {
                setSelectedDetailId(null);
            }
        }
    };

    const toggleTag = (tag: string) => {
        if (selectedTags.includes(tag)) setSelectedTags(selectedTags.filter(t => t !== tag));
        else setSelectedTags([...selectedTags, tag]);
    };

    // Filter Logic
    const filteredTree = useMemo(() => {
        if (!searchQuery && selectedTags.length === 0) return MOCK_TREE_DATA;

        const filterLine = (line: LineNode): LineNode | null => {
            const filteredStations = line.stations.map(filterStation).filter(Boolean) as StationNode[];
            if (filteredStations.length > 0) return { ...line, stations: filteredStations };
            return null;
        };

        const filterStation = (station: StationNode): StationNode | null => {
            const filteredAreas = station.areas.map(filterArea).filter(Boolean) as AreaNode[];
            if (filteredAreas.length > 0) return { ...station, areas: filteredAreas };
            return null;
        };

        const filterArea = (area: AreaNode): AreaNode | null => {
            const filteredCameras = area.cameras.filter(cam => {
                const matchSearch = !searchQuery || cam.name.toLowerCase().includes(searchQuery.toLowerCase()) || cam.id.toLowerCase().includes(searchQuery.toLowerCase());
                const matchTags = selectedTags.length === 0 || (cam.tags && cam.tags.some(t => selectedTags.includes(t)));
                return matchSearch && matchTags;
            });
            if (filteredCameras.length > 0) return { ...area, cameras: filteredCameras };
            return null;
        };

        return MOCK_TREE_DATA.map(filterLine).filter(Boolean) as LineNode[];
    }, [searchQuery, selectedTags]);

    // Displayed Feeds
    const displayedFeeds = useMemo(() => {
        let cameras: CameraNode[] = [];
        if (selectedNodeId) {
            const result = findNode(selectedNodeId, MOCK_TREE_DATA);
            if (result) cameras = collectCameras(result.node);
        } else {
            cameras = MOCK_TREE_DATA.flatMap(line => collectCameras(line));
        }

        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            cameras = cameras.filter(cam => cam.name.toLowerCase().includes(lowerQuery) || cam.id.toLowerCase().includes(lowerQuery));
        }

        if (selectedTags.length > 0) {
            cameras = cameras.filter(cam => cam.tags && cam.tags.some(tag => selectedTags.includes(tag)));
        }

        // Shuffle
        for (let i = cameras.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cameras[i], cameras[j]] = [cameras[j], cameras[i]];
        }

        return cameras.map(cam => ({
            id: cam.id,
            location: cam.name,
            url: cam.url || IMAGE_POOL[0],
            status: (cam.status === 'online' ? 'normal' : 'warning') as 'normal' | 'warning',
            timestamp: new Date().toLocaleTimeString()
        }));
    }, [selectedNodeId, searchQuery, selectedTags]);

    // Detail Data
    const selectedCameraDetails = useMemo(() => {
        if (!selectedDetailId) return null;
        const result = findNode(selectedDetailId, MOCK_TREE_DATA);
        if (result && result.type === 'camera') return result.node as CameraNode;
        return null;
    }, [selectedDetailId]);

    return (
        <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden">
            {/* Page Header (Toolbar) */}
            <div className="flex-shrink-0 h-14 bg-[#0f172a]/50 border-b border-cyan-900/30 flex items-center justify-between px-6 backdrop-blur">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-cyan-900/20 flex items-center justify-center border border-cyan-500/30">
                        <MonitorPlay className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white tracking-wide">视频监控中心</h2>
                        <div className="text-[10px] text-slate-400 font-mono flex gap-2">
                             <span>ONLINE: <span className="text-emerald-400">842</span></span>
                             <span>OFFLINE: <span className="text-red-400">12</span></span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                     <div className="flex items-center bg-slate-900/50 rounded border border-slate-800 p-0.5">
                        {[1, 4, 9, 16, 25].map(size => (
                            <button
                                key={size}
                                onClick={() => setGridSize(size as any)}
                                className={cn(
                                    "w-8 h-8 flex items-center justify-center rounded text-slate-500 hover:text-cyan-400 transition-colors",
                                    gridSize === size && "bg-cyan-950/50 text-cyan-400 shadow-sm border border-cyan-900/30"
                                )}
                                title={`${size} 画面`}
                            >
                                {size === 1 && <Maximize2 className="w-4 h-4" />}
                                {size === 4 && <Grid2x2 className="w-4 h-4" />}
                                {size === 9 && <Grid3x3 className="w-4 h-4" />}
                                {size === 16 && <LayoutGrid className="w-4 h-4" />}
                                {size === 25 && <span className="text-[10px] font-bold">25</span>}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex min-h-0">
                <CameraSidebar 
                    treeData={filteredTree}
                    expandedNodes={expandedNodes}
                    onToggleNode={toggleNode}
                    selectedNodeId={selectedNodeId}
                    onSelectNode={handleSelect}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    selectedTags={selectedTags}
                    onToggleTag={toggleTag}
                    availableTags={AVAILABLE_TAGS}
                    collectCameras={collectCameras}
                />
                
                <VideoGrid 
                    displayedFeeds={displayedFeeds}
                    gridSize={gridSize}
                    selectedDetailId={selectedDetailId}
                    onSelectFeed={setSelectedDetailId}
                />

                <CameraDetailPanel 
                    cameraDetails={selectedCameraDetails}
                />
            </div>
        </div>
    );
};
