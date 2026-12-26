import { RouteProps } from "@solidjs/router";
import { type Router } from "../../router";

export default function Logs(props: RouteProps<typeof Router.paths.logs>) {
  return <h1 class="text-xl font-semibold text-ink">Logs </h1>;
}
