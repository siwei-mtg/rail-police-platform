import React, { useState, useEffect } from 'react';
import { 
    Dialog, 
    DialogContent, 
    DialogHeader, 
    DialogTitle, 
    DialogFooter, 
    DialogDescription 
} from "../../ui/dialog";
import { Checkbox } from "../../ui/checkbox";
import { Button } from "../../ui/button";
import { Label } from "../../ui/label";
import { Bot, Sparkles, Zap } from 'lucide-react';
import { PostTemplate } from './data';

interface AutoScheduleModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (selectedPostIds: string[]) => void;
    availablePosts: PostTemplate[];
}

export const AutoScheduleModal = ({ isOpen, onClose, onConfirm, availablePosts }: AutoScheduleModalProps) => {
    // Initialize with all posts selected by default
    const [selectedPosts, setSelectedPosts] = useState<string[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Sync selection when availablePosts changes or modal opens
    useEffect(() => {
        if (isOpen) {
            setSelectedPosts(availablePosts.map(p => p.id));
        }
    }, [isOpen, availablePosts]); // Dependency on availablePosts ensures we catch updates

    const togglePost = (postId: string) => {
        setSelectedPosts(prev => 
            prev.includes(postId) 
                ? prev.filter(id => id !== postId)
                : [...prev, postId]
        );
    };

    const handleConfirm = () => {
        setIsSubmitting(true);
        // Simulate a small delay for "AI thinking"
        setTimeout(() => {
            onConfirm(selectedPosts);
            setIsSubmitting(false);
            onClose();
        }, 800);
    };

    const handleSelectAll = () => {
        if (selectedPosts.length === availablePosts.length) {
            setSelectedPosts([]);
        } else {
            setSelectedPosts(availablePosts.map(p => p.id));
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-[500px] bg-slate-950 border-slate-800 text-slate-200">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-xl text-white">
                        <Sparkles className="text-indigo-400" size={20} />
                        一键智能铺岗
                    </DialogTitle>
                    <DialogDescription className="text-slate-400">
                        选择需要自动生成排班的岗位。系统将根据规则自动填充人员。
                    </DialogDescription>
                </DialogHeader>

                <div className="py-4">
                    <div className="flex items-center justify-between mb-4">
                        <Label className="text-sm font-medium text-slate-300">选择岗位 ({selectedPosts.length})</Label>
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={handleSelectAll}
                            className="h-6 text-xs text-indigo-400 hover:text-indigo-300"
                        >
                            {selectedPosts.length === availablePosts.length ? '取消全选' : '全选'}
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {availablePosts.map((post) => (
                            <div 
                                key={post.id} 
                                className={`
                                    flex items-center space-x-3 p-3 rounded-lg border transition-all cursor-pointer
                                    ${selectedPosts.includes(post.id) 
                                        ? 'bg-indigo-500/10 border-indigo-500/50' 
                                        : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'}
                                `}
                                onClick={() => togglePost(post.id)}
                            >
                                <Checkbox 
                                    id={post.id} 
                                    checked={selectedPosts.includes(post.id)}
                                    onCheckedChange={() => togglePost(post.id)}
                                    className="border-slate-600 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                                />
                                <Label 
                                    htmlFor={post.id} 
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer text-slate-200"
                                >
                                    {post.name}
                                </Label>
                            </div>
                        ))}
                    </div>
                </div>

                <DialogFooter className="gap-2 sm:gap-0">
                    <Button variant="outline" onClick={onClose} className="border-slate-700 bg-transparent text-slate-300 hover:bg-slate-800 hover:text-white">
                        取消
                    </Button>
                    <Button 
                        onClick={handleConfirm} 
                        disabled={selectedPosts.length === 0 || isSubmitting}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <Bot className="animate-pulse" size={16} />
                                生成中...
                            </>
                        ) : (
                            <>
                                <Zap size={16} />
                                开始铺岗
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
