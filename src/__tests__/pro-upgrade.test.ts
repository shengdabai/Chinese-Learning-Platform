import React, { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import App from '@/App';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { NetworkStatusBanner } from '@/components/NetworkStatusBanner';
import { Navbar } from '@/components/Navbar';
import { Cart } from '@/pages/Cart';
import { CourseDetail } from '@/pages/CourseDetail';
import { Pricing } from '@/pages/Pricing';
import {
  STORAGE_KEY,
  buildCourseInquiryBrief,
  loadPersistedState,
  mockCourses,
  useStore,
} from '@/store/useStore';

vi.mock('sonner', () => ({ toast: { error: vi.fn(), success: vi.fn(), info: vi.fn() } }));
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem('hasVisited', 'true');
  useStore.setState({
    cart: [],
    savedCourseIds: [],
    courses: [],
    user: null,
    isLoggedIn: false,
    storageStatus: 'ok',
    storageNotice: null,
  });
  vi.clearAllMocks();
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.restoreAllMocks();
  localStorage.clear();
  window.history.replaceState({}, '', '/');
});

function collectSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      if (entry !== '__tests__') out.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx|css|html)$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

describe('persisted cart & saved courses with corrupted-storage recovery', () => {
  it('persists cart and saved courses to localStorage and rehydrates them cleanly', () => {
    useStore.getState().addToCart(mockCourses[0]);
    useStore.getState().toggleSavedCourse(mockCourses[1].id);

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    const parsed = JSON.parse(raw!);
    expect(parsed).toEqual({
      version: 1,
      cartCourseIds: ['1'],
      savedCourseIds: ['2'],
    });

    useStore.setState({ cart: [], savedCourseIds: [] });
    useStore.getState().hydrateFromStorage();

    expect(useStore.getState().cart.map((item) => item.courseId)).toEqual(['1']);
    expect(useStore.getState().savedCourseIds).toEqual(['2']);
    expect(useStore.getState().storageStatus).toBe('ok');
  });

  it('recovers without crashing on corrupted JSON and resets bad storage key', () => {
    localStorage.setItem(STORAGE_KEY, '{not-valid-json');
    const result = loadPersistedState(mockCourses);

    expect(result.cart).toEqual([]);
    expect(result.savedCourseIds).toEqual([]);
    expect(result.storageStatus).toBe('recovered');
    expect(result.storageNotice).toContain('已自动重置');
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('rejects malformed schema payloads and filters out unavailable or unknown courses', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 99, cartCourseIds: 'bad' }));
    expect(loadPersistedState(mockCourses).storageStatus).toBe('recovered');

    // Valid schema containing coming_soon ('6'), unknown ('999'), and duplicate ('1')
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        cartCourseIds: ['1', '1', '6', '999'],
        savedCourseIds: ['2', '6', '999', '2'],
      })
    );
    const hydrated = loadPersistedState(mockCourses);
    expect(hydrated.storageStatus).toBe('ok');
    expect(hydrated.cart.map((i) => i.courseId)).toEqual(['1']);
    expect(hydrated.savedCourseIds).toEqual(['2', '6']);
  });

  it('degrades gracefully when localStorage.setItem throws QuotaExceededError', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Quota exceeded', 'QuotaExceededError');
    });
    expect(() => useStore.getState().addToCart(mockCourses[0])).not.toThrow();
    expect(useStore.getState().cart).toHaveLength(1);
    expect(useStore.getState().storageStatus).toBe('unavailable');
  });
});

describe('interactive sample lesson preview dialog', () => {
  it('opens an accessible dialogue, tone breakdown, and audio-free study card on CourseDetail', () => {
    act(() =>
      root.render(
        React.createElement(
          MemoryRouter,
          { initialEntries: ['/courses/2'] },
          React.createElement(
            Routes,
            null,
            React.createElement(Route, {
              path: '/courses/:id',
              element: React.createElement(CourseDetail),
            })
          )
        )
      )
    );

    const previewBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('免费试听')
    )!;
    act(() => previewBtn.click());

    const dialog = container.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog!.textContent).toContain('核心情景对话');
    expect(dialog!.textContent).toContain('关键词声调拆解');
    expect(dialog!.textContent).toContain('静音自测学习卡');
    expect(dialog!.textContent).toContain('duìqí');

    // Toggle Pinyin visibility
    const togglePinyin = Array.from(dialog!.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('隐藏拼音')
    )!;
    act(() => togglePinyin.click());
    expect(togglePinyin.getAttribute('aria-pressed')).toBe('false');

    // Reveal audio-free study card answer
    const flipCard = Array.from(dialog!.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('翻转查看参考答案')
    )!;
    act(() => flipCard.click());
    expect(dialog!.textContent).toContain('使用提示');

    // Compliant conversion link inside preview modal
    const ctaLink = dialog!.querySelector('a[href^="https://zturnsgo.com/pricing"]');
    expect(ctaLink).not.toBeNull();
    expect(ctaLink!.getAttribute('rel')).toContain('noopener');
    expect(ctaLink!.getAttribute('rel')).toContain('noreferrer');
  });
});

describe('error boundary, offline status, permission_denied, and interrupted recovery', () => {
  it('catches runtime render errors in ErrorBoundary and supports reset', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const suppressExpectedError = (event: ErrorEvent) => {
      if (event.error instanceof Error && event.error.message === 'Simulated render crash') {
        event.preventDefault();
      }
    };
    window.addEventListener('error', suppressExpectedError);
    let shouldThrow = true;
    function BrokenView() {
      if (shouldThrow) throw new Error('Simulated render crash');
      return React.createElement('p', null, 'Recovered OK');
    }

    try {
      act(() =>
        root.render(
          React.createElement(ErrorBoundary, null, React.createElement(BrokenView))
        )
      );

      const alert = container.querySelector('[role="alert"]');
      expect(alert).not.toBeNull();
      expect(alert!.textContent).toContain('Simulated render crash');

      shouldThrow = false;
      const retryBtn = Array.from(container.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('重新尝试渲染')
      )!;
      act(() => retryBtn.click());
      expect(container.textContent).toContain('Recovered OK');
    } finally {
      window.removeEventListener('error', suppressExpectedError);
      consoleSpy.mockRestore();
    }
  });

  it('displays offline status banner when browser goes offline and clears on online', () => {
    const originalOnLine = Object.getOwnPropertyDescriptor(Navigator.prototype, 'onLine');
    Object.defineProperty(navigator, 'onLine', { configurable: true, value: false });

    act(() => root.render(React.createElement(NetworkStatusBanner)));
    expect(container.textContent).toContain('当前处于离线状态');

    Object.defineProperty(navigator, 'onLine', { configurable: true, value: true });
    act(() => window.dispatchEvent(new Event('online')));
    expect(container.textContent).toBe('');

    if (originalOnLine) Object.defineProperty(Navigator.prototype, 'onLine', originalOnLine);
  });

  it('renders permission_denied recovery screen for restricted member routes', () => {
    window.history.replaceState({}, '', '/profile');
    act(() => root.render(React.createElement(App)));
    const gate = container.querySelector('[data-state="permission_denied"]');
    expect(gate).not.toBeNull();
    expect(gate!.textContent).toContain('403');
    expect(gate!.querySelector('a[href^="https://zturnsgo.com/pricing"]')).not.toBeNull();
  });

  it('supports interrupted checkout-cancel recovery in Cart without losing selected courses', () => {
    useStore.getState().addToCart(mockCourses[0]);
    act(() => root.render(React.createElement(MemoryRouter, null, React.createElement(Cart))));

    const checkoutBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('去结算')
    )!;
    act(() => checkoutBtn.click());
    expect(container.textContent).toContain('官方报名与咨询引导');

    const cancelBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('取消操作')
    )!;
    act(() => cancelBtn.click());
    expect(container.textContent).toContain('已取消本次结算引导');
    expect(useStore.getState().cart).toHaveLength(1);

    const brief = buildCourseInquiryBrief(useStore.getState().cart, ['2']);
    expect(brief).toContain('https://zturnsgo.com/pricing');
    expect(brief).toContain('https://zturnsgo.com/for-business');
    expect(brief).toContain(mockCourses[0].title);
  });
});

describe('conversion links, CJK IME guard, and compliance invariants', () => {
  it('routes Pricing CTAs to zturnsgo.com ($119 & $490) and opens Sample Lesson Preview on Free tier', () => {
    act(() => root.render(React.createElement(MemoryRouter, null, React.createElement(Pricing))));

    const pricingCta = container.querySelector('a[href^="https://zturnsgo.com/pricing"]');
    const businessCta = container.querySelector('a[href^="https://zturnsgo.com/for-business"]');
    expect(pricingCta).not.toBeNull();
    expect(businessCta).not.toBeNull();
    expect(pricingCta!.getAttribute('rel')).toContain('noopener');
    expect(businessCta!.getAttribute('rel')).toContain('noopener');
    expect(container.textContent).toContain('$119');
    expect(container.textContent).toContain('$490');

    const freePreviewBtn = Array.from(container.querySelectorAll('button')).find((b) =>
      b.textContent?.includes('立即体验免费试听课')
    )!;
    act(() => freePreviewBtn.click());
    expect(container.querySelector('[role="dialog"]')).not.toBeNull();
  });

  it('guards Navbar search Enter key against CJK IME composition', () => {
    act(() => root.render(React.createElement(MemoryRouter, null, React.createElement(Navbar))));
    const input = container.querySelector('input[type="search"]') as HTMLInputElement;
    const event = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    Object.defineProperty(event, 'isComposing', { value: true });
    act(() => {
      input.dispatchEvent(event);
    });
    expect(window.location.pathname).toBe('/');
  });

  it('contains zero China-city literals, zero fake ICP numbers, and zero Waffo references in source', () => {
    const srcFiles = [
      ...collectSourceFiles(resolve('src')),
      resolve('index.html'),
    ];
    const forbidden = /北京|上海|广州|深圳|朝阳区|京ICP备|京公网安备|京B2|400-123-4567|Waffo/i;
    for (const file of srcFiles) {
      const content = readFileSync(file, 'utf8');
      expect(content, `Forbidden literal in ${file}`).not.toMatch(forbidden);
    }
  });
});
