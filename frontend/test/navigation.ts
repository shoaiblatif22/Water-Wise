import { mock } from "bun:test";

/** State behind the mocked `next/navigation` hooks (see setup.ts). */
export const navigation = {
  pathname: "/",
  router: {
    push: mock<(href: string) => void>(() => {}),
    replace: mock<(href: string) => void>(() => {}),
    prefetch: mock<(href: string) => void>(() => {}),
    back: mock(() => {}),
    forward: mock(() => {}),
    refresh: mock(() => {}),
  },
};

export function resetNavigation() {
  navigation.pathname = "/";
  for (const fn of Object.values(navigation.router)) {
    fn.mockClear();
  }
}
