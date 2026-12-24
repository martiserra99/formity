import * as Select from "@radix-ui/react-select";
import { ChevronDown } from "lucide-react";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";

import { Logo } from "@/components/icons";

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
      <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-line bg-surface px-4 sm:px-6">
        <span className="flex items-center gap-2.5 text-base font-semibold text-ink">
          <Logo className="shrink-0" />
          Formity examples
        </span>
        <Select.Root
          value={current.path}
          onValueChange={(path) => navigate(`/examples/${path}`)}
        >
          <Select.Trigger
            aria-label="Select an example"
            className="flex h-9 w-36 shrink-0 cursor-pointer items-center justify-between rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-accent-strong focus-visible:border-accent-strong focus-visible:outline-1 focus-visible:outline-accent-strong data-[state=open]:border-accent-strong sm:w-40"
          >
            <Select.Value />
            <Select.Icon asChild>
              <ChevronDown size={16} className="shrink-0 text-muted" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={4}
              className="z-50 w-(--radix-select-trigger-width) overflow-hidden rounded-lg border border-line bg-surface"
            >
              <Select.Viewport className="p-1">
                {routes.map((route) => (
                  <Select.Item
                    key={route.path}
                    value={route.path}
                    className="flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-ink outline-none select-none data-highlighted:bg-tint data-highlighted:text-accent-text"
                  >
                    <Select.ItemText>{route.name}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </header>
      <main className="dots min-h-0 flex-1 overflow-auto px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-140 rounded-xl border border-line bg-surface px-4 sm:px-6">
          <div className="border-b border-line py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-6.5 items-center justify-center rounded-sm bg-accent text-xs font-semibold text-on-accent">
                {String(routes.indexOf(current) + 1).padStart(2, "0")}
              </span>
              <h1 className="text-lg/6 font-semibold text-ink">
                {current.name}
              </h1>
            </div>
            <p className="mt-1.5 text-sm text-muted">{current.description}</p>
          </div>
          <div className="py-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
