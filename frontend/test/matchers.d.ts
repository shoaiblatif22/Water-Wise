import type { TestingLibraryMatchers } from "@testing-library/jest-dom/matchers";

// Adds jest-dom's matchers (toBeInTheDocument, toHaveAttribute, …) to Bun's `expect` types.
// Declaration merging needs these interfaces, even though they add no members of their own.
declare module "bun:test" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface Matchers<T> extends TestingLibraryMatchers<typeof expect.stringContaining, T> {}
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface AsymmetricMatchers extends TestingLibraryMatchers<typeof expect.stringContaining, unknown> {}
}
