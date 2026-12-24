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
      <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b-2 border-line bg-surface px-4 sm:px-8">
        <span className="flex items-center gap-3 text-xl/6 font-bold text-ink">
          <Logo className="shrink-0" />
          Formity examples
        </span>
        <Select.Root
          value={current.path}
          onValueChange={(path) => navigate(`/examples/${path}`)}
        >
          <Select.Trigger
            aria-label="Select an example"
            className="flex h-10.5 w-40 shrink-0 cursor-pointer items-center justify-between rounded-[10px] border-2 border-line bg-surface px-3.5 text-[17px] font-[550] text-ink outline-none hover:border-accent-strong focus-visible:border-accent-strong data-[state=open]:border-accent-strong sm:w-44"
          >
            <Select.Value />
            <Select.Icon asChild>
              <ChevronDown size={18} className="shrink-0 text-muted" />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Content
              position="popper"
              sideOffset={4}
              className="z-50 w-(--radix-select-trigger-width) overflow-hidden rounded-[14px] border-2 border-line bg-surface shadow-card"
            >
              <Select.Viewport className="p-1.5">
                {routes.map((route) => (
                  <Select.Item
                    key={route.path}
                    value={route.path}
                    className="flex cursor-pointer items-center rounded-lg px-3 py-2 text-[17px] font-[550] text-ink outline-none select-none data-highlighted:bg-tint data-highlighted:text-accent-text"
                  >
                    <Select.ItemText>{route.name}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        </Select.Root>
      </header>
      <main className="dots min-h-0 flex-1 overflow-auto px-4 py-8 sm:py-16">
        <div className="mx-auto max-w-155.5 rounded-[18px] border-2 border-line bg-surface px-4 shadow-card sm:px-6">
          <div className="border-b border-line pt-5.5 pb-5">
            <div className="flex items-center gap-3">
              <span className="flex h-6.5 w-8 items-center justify-center rounded-md bg-accent text-sm font-[750] text-on-accent">
                {String(routes.indexOf(current) + 1).padStart(2, "0")}
              </span>
              <h1 className="text-2xl/7 font-bold text-ink">{current.name}</h1>
            </div>
            <p className="mt-2.5 text-lg/6 font-medium text-muted">
              {current.description}
            </p>
          </div>
          <div className="py-8">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}
