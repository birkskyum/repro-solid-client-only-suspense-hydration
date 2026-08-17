import { Router } from "@solidjs/router";
import { clientOnly } from "@solidjs/start";
import { FileRoutes } from "@solidjs/start/router";
import { Suspense } from "solid-js";

const ClientComponent = clientOnly(() => import("./ClientComponent"));

export default function App() {
  return (
    <>
      <ClientComponent />
      <Router root={props => <Suspense>{props.children}</Suspense>}>
        <FileRoutes />
      </Router>
    </>
  );
}
