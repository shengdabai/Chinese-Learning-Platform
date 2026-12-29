import React, { useEffect, useState } from 'react';
import { WifiOff, AlertCircle, X } from 'lucide-react';
import { useStore } from '@/store/useStore';

export const NetworkStatusBanner: React.FC = () => {
  const [isOffline, setIsOffline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const { storageNotice, storageStatus, dismissStorageNotice } = useStore();

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (!isOffline && !storageNotice) return null;

  return (
    <div className="space-y-0">
      {isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-sm"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
            <WifiOff className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
            <span>
              当前处于离线状态：本地课程浏览、文字试听卡与选课单仍可离线使用；跳转 zturnsgo.com 报名需恢复网络连接（reconnect）。
            </span>
          </div>
        </div>
      )}
      {storageNotice && (
        <div
          role={storageStatus === 'recovered' ? 'alert' : 'status'}
          aria-live="polite"
          className="bg-blue-50 border-b border-blue-200 text-blue-900 px-4 py-2.5 text-sm"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>{storageNotice}</span>
            </div>
            <button
              type="button"
              onClick={dismissStorageNotice}
              aria-label="关闭存储提示"
              className="p-1 rounded hover:bg-blue-100 text-blue-800"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
