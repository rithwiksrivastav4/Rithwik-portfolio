import '@testing-library/jest-dom';

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  writable: true,
  value: () => null,
});

jest.mock('gsap', () => {
  const createTimeline = () => {
    const tl = {
      fromTo: () => tl,
      to: () => tl,
      set: () => tl,
      add: () => tl,
      play: () => tl,
      reverse: () => tl,
      kill: () => {},
    };
    return tl;
  };
  return {
    gsap: {
      registerPlugin: () => {},
      set: () => {},
      to: () => {},
      fromTo: () => {},
      delayedCall: () => ({ kill: () => {} }),
      parseEase: () => (p) => p,
      timeline: createTimeline,
      matchMedia: () => ({
        add: (_query, fn) => {
          if (typeof fn === 'function') fn();
        },
        revert: () => {},
      }),
      context: (fn) => {
        if (typeof fn === 'function') fn();
        return { revert: () => {} };
      },
      utils: {
        distribute: () => () => 0,
      },
    },
  };
});

jest.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    create: () => ({ kill: () => {} }),
    getAll: () => [],
  },
}));

jest.mock('gsap/SplitText', () => ({
  SplitText: class MockSplitText {
    constructor(el, opts) {
      if (opts && typeof opts.onSplit === 'function') {
        opts.onSplit({ chars: [el], words: [el], lines: [el], masks: [el] });
      }
    }
    revert() {}
  },
}));

jest.mock('@gsap/react', () => ({
  useGSAP: (fn) => {
    const React = require('react');
    React.useEffect(() => {
      const cleanup = typeof fn === 'function' ? fn() : undefined;
      return typeof cleanup === 'function' ? cleanup : undefined;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
  },
}));
