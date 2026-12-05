/**
 * @description Guards against double-mount when the entry module is evaluated twice.
 * @linked FR-SS-DEPLOY-001
 */
import { describe, expect, test, vi, beforeEach } from 'vitest';
import { mountStreamSuiteApp, type StreamSuiteBootstrapWindow } from './streamSuiteMount';

const mockMount = vi.fn(() => ({ destroy: vi.fn() }));

vi.mock('svelte', () => ({
  mount: (...args: unknown[]) => mockMount(...args),
}));

describe('mountStreamSuiteApp', () => {
  beforeEach(() => {
    mockMount.mockClear();
    delete (window as StreamSuiteBootstrapWindow).__STREAM_SUITE_MOUNTED__;
    document.body.innerHTML = '<div id="sss-root"></div>';
  });

  test('[FR-SS-DEPLOY-001] mounts once to #sss-root', () => {
    const App = {} as never;
    const first = mountStreamSuiteApp({ App });
    const second = mountStreamSuiteApp({ App });

    expect(first).not.toBeNull();
    expect(second).toBeNull();
    expect(mockMount).toHaveBeenCalledTimes(1);
    expect(mockMount.mock.calls[0][1]).toMatchObject({
      target: document.getElementById('sss-root'),
    });
  });
});