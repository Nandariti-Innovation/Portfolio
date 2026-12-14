"use client";

import dynamic from "next/dynamic";

// BrowserRouter and the WebGL scene require a browser during initial render.
const ClientApp = dynamic(() => import("../main"), {
  ssr: false,
  loading: () => <div role="status" className="grid min-h-screen place-items-center text-primary">Loading page…</div>,
});
export default ClientApp;
