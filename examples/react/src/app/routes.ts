import type { ComponentType } from "react";

import Basic from "@/examples/basic";
import Condition from "@/examples/condition";
import Choose from "@/examples/choose";
import Loop from "@/examples/loop";
import Jump from "@/examples/jump";
import Subflow from "@/examples/subflow";
import State from "@/examples/state";
import LiveValues from "@/examples/live-values";
import Sidebar from "@/examples/sidebar";

interface Route {
  name: string;
  path: string;
  component: ComponentType;
}

export const routes: Route[] = [
  { name: "Basic", path: "basic", component: Basic },
  { name: "Condition", path: "condition", component: Condition },
  { name: "Choose", path: "choose", component: Choose },
  { name: "Loop", path: "loop", component: Loop },
  { name: "Jump", path: "jump", component: Jump },
  { name: "Subflow", path: "subflow", component: Subflow },
  { name: "State", path: "state", component: State },
  { name: "Live values", path: "live-values", component: LiveValues },
  { name: "Sidebar", path: "sidebar", component: Sidebar },
];
