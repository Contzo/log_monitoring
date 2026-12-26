import "@fontsource/ibm-plex-sans/400.css"; // normal text
import "@fontsource/ibm-plex-sans/500.css"; // font-medium
import "@fontsource/ibm-plex-sans/600.css"; // font-semibold
import "@fontsource/ibm-plex-mono/400.css"; // log text, paths, IPs

import { Title } from "@solidjs/meta";
import { Errored, Loading } from "solid-js";
import ErrorFallback from "./components/ui/ErrorFallback";
import LoadingSignal from "./components/ui/LoadingSignal";
import { Router } from "./router";
import "./App.css";

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>Log Monitor</Title>
          {/* Whole screen: the current user and the login check */}
          <Errored
            fallback={(error, reset) => (
              <main class="min-h-screen bg-page p-6">
                <ErrorFallback error={error()} onRetry={reset} />
              </main>
            )}
          >
            <Loading
              fallback={
                <main class="flex min-h-screen items-center justify-center bg-page">
                  <LoadingSignal />
                </main>
              }
            >
              {props.children}
            </Loading>
          </Errored>
        </>
      )}
    </Router>
  );
}
