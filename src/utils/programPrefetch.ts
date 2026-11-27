import { prefetchReadingProgram } from '../components/reading/readingPrefetch';

export type PrefetchableAppView =
  | 'home'
  | 'mushaf'
  | 'tajweed'
  | 'reading'
  | 'whiteboard'
  | 'students'
  | 'reports';

const prefetchedViews = new Set<PrefetchableAppView>();
const prefetchedTajweedTopics = new Set<string>();
let idleQueueStarted = false;

export function prefetchProgram(view: PrefetchableAppView): void {
  if (typeof window === 'undefined' || view === 'home') return;
  if (prefetchedViews.has(view)) return;
  prefetchedViews.add(view);

  switch (view) {
    case 'mushaf':
      void import('../components/mushaf/MushafView');
      void import('../components/MushafProgram').then((mod) => {
        mod.prefetchMushafDataset?.();
      });
      break;
    case 'tajweed':
      void import('../components/tajweed/TajweedProgram');
      void import('../components/NoonSakinahSection');
      break;
    case 'reading':
      void import('../components/reading/ReadingProgram');
      prefetchReadingProgram();
      break;
    case 'whiteboard':
      void import('../components/whiteboard/WhiteboardProgram');
      break;
    case 'students':
      void import('../components/students/StudentsProgram');
      break;
    case 'reports':
      void import('../components/reports/ReportsProgram');
      break;
  }
}

export function prefetchTajweedTopic(topicId: string): void {
  if (typeof window === 'undefined') return;
  if (prefetchedTajweedTopics.has(topicId)) return;
  prefetchedTajweedTopics.add(topicId);

  if (topicId === 'noon_sakinah') {
    void import('../components/NoonSakinahSection');
  } else if (topicId === 'qalqalah') {
    void import('../components/QalqalahSection');
  } else if (topicId === 'noon_meem') {
    void import('../components/NoonMeemSection');
  }
}

export function prefetchAllProgramsOnIdle(): () => void {
  if (typeof window === 'undefined' || idleQueueStarted) {
    return () => {};
  }
  idleQueueStarted = true;

  const queue: PrefetchableAppView[] = [
    'mushaf',
    'tajweed',
    'reading',
    'whiteboard',
    'students',
    'reports',
  ];

  let index = 0;
  let cancelled = false;
  let timerId: number | null = null;
  let idleId: number | null = null;

  const w = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };

  const scheduleNext = () => {
    if (cancelled || index >= queue.length) return;
    const runStep = () => {
      if (cancelled || index >= queue.length) return;
      const view = queue[index++];
      prefetchProgram(view);
      if (index < queue.length) {
        timerId = window.setTimeout(scheduleNext, 260);
      }
    };

    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(runStep, { timeout: 1400 });
    } else {
      timerId = window.setTimeout(runStep, 450);
    }
  };

  timerId = window.setTimeout(scheduleNext, 600);

  return () => {
    cancelled = true;
    idleQueueStarted = false;
    if (timerId !== null) window.clearTimeout(timerId);
    if (idleId !== null && typeof w.cancelIdleCallback === 'function') {
      w.cancelIdleCallback(idleId);
    }
  };
}
