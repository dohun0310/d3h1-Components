import type { Preview } from "@storybook/react-vite";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./preview.css";

const preview: Preview = {
  parameters: {
    layout: "centered",
  },
};

export default preview;
