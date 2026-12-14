import { AsyncLocalStorage } from "node:async_hooks";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { plugin } from "bun";

// Next.js's server runtime provides this global; its modules (e.g. the console patch
// installed by `next/server`) fall back to a stub that throws without it.
Object.assign(globalThis, { AsyncLocalStorage });

GlobalRegistrator.register({ url: "http://localhost:3000" });

// Stylesheets mean nothing to the DOM tests; load them as empty modules.
plugin({
  name: "css-stub",
  setup(build) {
    build.onLoad({ filter: /\.css$/ }, () => ({ contents: "", loader: "js" }));
  },
});
