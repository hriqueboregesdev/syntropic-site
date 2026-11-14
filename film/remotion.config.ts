import path from "node:path";
import { Config } from "@remotion/cli/config";

/**
 * O filme importa os componentes compartilhados de ../src/components/intelligence.
 * React e lucide-react sempre vêm de film/node_modules, para haver uma única cópia.
 */
const here = process.cwd();
Config.overrideWebpackConfig((config) => ({
  ...config,
  resolve: {
    ...config.resolve,
    alias: {
      ...(config.resolve?.alias ?? {}),
      react: path.join(here, "node_modules/react"),
      "react-dom": path.join(here, "node_modules/react-dom"),
      "lucide-react": path.join(here, "node_modules/lucide-react"),
    },
  },
}));

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setConcurrency(4);
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
