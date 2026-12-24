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
  description: string;
  path: string;
  component: ComponentType;
}

export const routes: Route[] = [
  {
    name: "Basic",
    description: "Go back without losing your answers.",
    path: "basic",
    component: Basic,
  },
  {
    name: "Condition",
    description: "Choose the next step based on an answer.",
    path: "condition",
    component: Condition,
  },
  {
    name: "Choose",
    description: "Choose between several steps based on an answer.",
    path: "choose",
    component: Choose,
  },
  {
    name: "Loop",
    description: "Repeat a step for each technology.",
    path: "loop",
    component: Loop,
  },
  {
    name: "Jump",
    description: "Edit an answer and return to review.",
    path: "jump",
    component: Jump,
  },
  {
    name: "Subflow",
    description: "Nest one flow inside another.",
    path: "subflow",
    component: Subflow,
  },
  {
    name: "State",
    description: "Pick up where you left off.",
    path: "state",
    component: State,
  },
  {
    name: "Live values",
    description: "Keep a live order summary across steps.",
    path: "live-values",
    component: LiveValues,
  },
  {
    name: "Sidebar",
    description: "Jump back to any completed step.",
    path: "sidebar",
    component: Sidebar,
  },
];
