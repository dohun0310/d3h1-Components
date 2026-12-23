import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/**/*.{ts,tsx}"],
  root: "src",
  platform: "neutral",
  unbundle: true,
  dts: true,
  copy: ["src/styles.css", "src/shadcn.css"],
  inputOptions: {
    // 파일마다 따로 빌드하므로 "use client" 지시문은 결과물 첫 줄에 그대로 남는다.
    checks: { moduleLevelDirective: false },
  },
});
