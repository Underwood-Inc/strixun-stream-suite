import { mount, type Component } from 'svelte';

export interface StreamSuiteBootstrapWindow extends Window {
  __STREAM_SUITE_MOUNTED__?: boolean;
}

export interface MountStreamSuiteAppOptions {
  App: Component;
  rootId?: string;
}

/**
 * Mount the root Svelte app once. Analytics SPA hooks (and other reinjectors) may
 * request `/assets/js/main.js` a second time with a different module URL than index.html;
 * guard so we never stack duplicate chrome.
 */
export function mountStreamSuiteApp(options: MountStreamSuiteAppOptions): ReturnType<typeof mount> | null {
  const win = window as unknown as StreamSuiteBootstrapWindow;
  if (win.__STREAM_SUITE_MOUNTED__) {
    console.warn('[Stream Suite] Duplicate bootstrap skipped');
    return null;
  }
  win.__STREAM_SUITE_MOUNTED__ = true;

  const rootId = options.rootId ?? 'sss-root';
  const mountTarget = document.getElementById(rootId) ?? document.body;

  return mount(options.App, {
    target: mountTarget,
    props: {},
  });
}