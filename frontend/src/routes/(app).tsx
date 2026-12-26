import { Errored, Loading, type ParentProps } from "solid-js";
import SideBar from "../components/layout/SideBar";
import ErrorFallback from "../components/ui/ErrorFallback";
import LoadingSignal from "../components/ui/LoadingSignal";
import { UserProvider } from "../contexts/UserContext";

// Layout for every page in the (app) folder. Login is outside it.
export default function AppLayout(props: ParentProps) {
  return (
    <UserProvider>
      <div class="flex min-h-screen bg-page">
        <SideBar />
        <main class="min-w-0 flex-1 p-6">
          {/* Page content only: the sidebar stays visible */}
          <Errored fallback={(error, reset) => <ErrorFallback error={error()} onRetry={reset} />}>
            <Loading
              fallback={
                <div class="flex justify-center py-16">
                  <LoadingSignal />
                </div>
              }
            >
              {props.children}
            </Loading>
          </Errored>
        </main>
      </div>
    </UserProvider>
  );
}
