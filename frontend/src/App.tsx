import "@fontsource/ibm-plex-sans/400.css"; // normal text
import "@fontsource/ibm-plex-sans/500.css"; // font-medium
import "@fontsource/ibm-plex-sans/600.css"; // font-semibold
import "@fontsource/ibm-plex-mono/400.css"; // log text, paths, IPs

import { Title } from "@solidjs/meta";
import { Loading } from "solid-js";
import { Router } from "./router";
import "./App.css";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Log Monitor</Title>
          <Loading fallback={<main class="px-4 py-12">Loading…</main>}>{props.children}</Loading>
        </>
      )}
    </Router>
  );
}
