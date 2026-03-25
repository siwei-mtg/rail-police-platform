import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../ui/dialog';
import { Search, Monitor, Video } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface SmartSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSearch: (query: string) => void;
}

export const SmartSearchModal = ({ isOpen, onClose, onSearch }: SmartSearchModalProps) => {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    // Simulate search processing delay
    setTimeout(() => {
      setIsSearching(false);
      onSearch(query);
      onClose();
      setQuery(''); // Reset query
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[600px] border-0 bg-transparent p-0 shadow-none overflow-visible sm:rounded-2xl [&>button]:hidden">
        <DialogDescription className="sr-only">
          输入关键词搜索监控设备点位
        </DialogDescription>
        
        <div className="relative">
           {/* Glow Effect */}
           <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500 rounded-2xl blur opacity-30 animate-pulse" />
           
           <div className="bg-[#020617]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 relative shadow-2xl overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Video className="w-24 h-24 text-cyan-500" />
              </div>

              <div className="relative z-10 flex flex-col gap-6">
                 <div className="flex items-center justify-between">
                    <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                      <Monitor className="w-5 h-5 text-cyan-400" />
                      <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-200">
                        视频监控智能体检索
                      </span>
                    </DialogTitle>
                    {/* Custom close button preserved, default hidden via CSS [&>button]:hidden on DialogContent */}
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </button>
                 </div>

                 <form onSubmit={handleSearch} className="flex flex-col gap-2">
                    <div className="relative group">
                       <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" />
                       <Input 
                          autoFocus
                          value={query}
                          onChange={(e) => setQuery(e.target.value)}
                          placeholder="您想查找哪些视频监控设备？"
                          className="h-14 pl-12 pr-4 bg-slate-900/50 border-slate-700 text-lg text-white placeholder:text-slate-500 rounded-xl focus-visible:ring-cyan-500/50 focus-visible:border-cyan-500 transition-all"
                       />
                    </div>
                    
                    <div className="flex justify-end pt-2">
                        {isSearching ? (
                          <div className="h-10 flex items-center gap-2 text-cyan-400 text-sm font-medium animate-pulse px-4">
                             <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                             <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                             <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                             正在检索相关设备...
                          </div>
                        ) : (
                          <Button 
                            type="submit"
                            disabled={!query.trim()}
                            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] border-0 h-10 px-8 rounded-lg font-medium transition-all"
                          >
                            开始检索
                          </Button>
                        )}
                    </div>
                 </form>

                 <div className="flex flex-wrap gap-2 pt-2">
                    <span className="text-xs text-slate-500 py-1">常用点位:</span>
                    {['柯桥站', '越王路', '站台层', '出入口', '安检处'].map(tag => (
                       <button 
                         key={tag}
                         type="button"
                         onClick={() => setQuery(tag)}
                         className="px-2.5 py-1 rounded-full bg-slate-800/50 border border-slate-700/50 text-xs text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30 hover:bg-cyan-950/30 transition-all"
                       >
                         {tag}
                       </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
