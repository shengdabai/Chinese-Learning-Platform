import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || '页面渲染遇到意外中断',
    };
  }

  componentDidCatch(error: Error): void {
    // Kept concise so callers/monitoring see root error without leaking user state
    console.error('[ErrorBoundary]', error.message);
  }

  handleReset = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-[60vh] flex items-center justify-center bg-gray-50 px-4 py-12">
          <div
            role="alert"
            className="max-w-lg w-full bg-white rounded-xl border border-red-200 shadow-sm p-8 text-center"
          >
            <div className="mx-auto w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {this.props.fallbackTitle ?? '页面出现临时异常'}
            </h1>
            <p className="text-gray-600 text-sm mb-2">
              你的本地选课单和收藏进度已保留，不会因本次异常丢失。
            </p>
            <p className="text-xs text-red-700 bg-red-50 rounded-md px-3 py-2 mb-6 break-words">
              错误提示：{this.state.errorMessage}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="primary" onClick={this.handleReset}>
                <RotateCcw className="h-4 w-4 mr-2" aria-hidden="true" />
                重新尝试渲染
              </Button>
              <a
                href="/courses"
                className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                返回课程目录
              </a>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
