import * as Select from "@radix-ui/react-select";
import { ChevronDown } from "lucide-react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";

import { routes } from "./routes";

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const current = routes.find((route) => {
    return location.pathname.split("/")[2] === route.path;
  });
  if (!current) {
    return <Navigate to="/examples/basic" replace />;
  }
  return (
    <div className="flex h-screen flex-col">
      <title>{`${current.name} - Formity examples`}</title>
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-4">
        <span className="text-sm font-bold text-gray-950">
          Formity examples
        </span>
        <Select.Root
          value={current.path}
          onValueChange={(path) => navigate(`/examples/${path}`)}
        >
          <Select.Trigger
            aria-label="Select an example"
            className="flex h-10 w-44 cursor-pointer items-center justify-between rounded-lg border border-gray-200 bg-white px-4 text-sm font-medium text-gray-950 transition-all outline-none focus-visible:border-gray-400 focus-visible:ring-2 focus-visible:ring-gray-400/15"
          >
            <Select.Value />
            <Select.Icon asChild>
              <ChevronDown size={14} className="shrink-0 text-gray-400" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={4}
              className="z-50 w-(--radix-select-trigger-width) overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm"
            >
              <Select.Viewport className="p-1">
                {routes.map((route) => (
                  <Select.Item
                    key={route.path}
                    value={route.path}
                    className="flex cursor-pointer items-center rounded-md px-3 py-2 text-sm text-gray-950 outline-none select-none data-highlighted:bg-gray-100"
                  >
                    <Select.ItemText>{route.name}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </header>
      <main className="min-h-0 flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
