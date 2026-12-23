import { defineConfig } from "rolldown";
import { dts } from "rolldown-plugin-dts";

// Joins the declarations that `tsc` has generated for a package into one file,
// because imports between them do not resolve with `node16` or `nodenext`.
export default defineConfig({
  input: "./.types/index.d.ts",
  external: [/^[^./]/],
  // The input is already declarations, so `oxc` has nothing to generate.
  plugins: [dts({ dtsOnly: true, generator: "oxc", tsconfig: false })],
  output: { dir: "dist" },
});
