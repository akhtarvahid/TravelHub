import React, { Suspense } from "react";

const Flight = React.lazy(() => import('app2/App'))
export default function App() {
  return <div>
    <h3>ContainerApp</h3>
    <Suspense fallback="Loading...">
      <Flight />
    </Suspense>
  </div>;
}
