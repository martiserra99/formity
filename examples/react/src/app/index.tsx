import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { Header } from "./header";
import { routes } from "./routes";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/examples" element={<Header />}>
          {routes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<route.component />}
            />
          ))}
        </Route>
        <Route path="*" element={<Navigate to="/examples/basic" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
