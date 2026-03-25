import React from 'react';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';

export interface BreadcrumbItem {
    label: string;
    href?: string;
    onClick?: () => void;
}

interface PageHeaderProps {
    title: string;
    breadcrumbs?: BreadcrumbItem[];
    onBack?: () => void;
    className?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ 
    title, 
    breadcrumbs = [], 
    onBack,
    className 
}) => {
    return (
        <div className={cn("flex items-center gap-3 w-full border-b border-white/5 pb-4", className)}>
            {onBack && (
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={onBack}
                    className="w-8 h-8 rounded-full border border-white/10 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-950/30 transition-all mr-1"
                >
                    <ArrowLeft className="w-4 h-4" />
                </Button>
            )}

            <div className="flex items-center flex-wrap gap-2 text-sm">
                {/* Home / Root */}
                <div className="flex items-center gap-2 text-slate-500">
                   <Home className="w-4 h-4" />
                </div>
                
                <ChevronRight className="w-3 h-3 text-slate-700" />

                {/* Breadcrumbs */}
                {breadcrumbs.map((item, index) => (
                    <React.Fragment key={index}>
                        <span 
                            className={cn(
                                "transition-colors",
                                item.onClick ? "cursor-pointer hover:text-cyan-400 text-slate-500" : "text-slate-500"
                            )}
                            onClick={item.onClick}
                        >
                            {item.label}
                        </span>
                        <ChevronRight className="w-3 h-3 text-slate-700" />
                    </React.Fragment>
                ))}

                {/* Current Page Title - Explicitly White/Active */}
                <div className="flex items-center gap-2">
                    <span className="text-white font-medium tracking-wide text-base">
                        {title}
                    </span>
                    {/* Optional FUI decoration */}
                    <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full shadow-[0_0_8px_#22d3ee]" />
                </div>
            </div>
            
            {/* Right side decoration lines */}
            <div className="ml-auto flex items-center gap-1 opacity-50">
                <div className="w-2 h-1 bg-slate-700 skew-x-[-20deg]" />
                <div className="w-2 h-1 bg-slate-700 skew-x-[-20deg]" />
                <div className="w-12 h-1 bg-slate-800 skew-x-[-20deg]" />
            </div>
        </div>
    );
};
