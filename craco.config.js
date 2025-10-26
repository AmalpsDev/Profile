const path = require("path");
require("dotenv").config();

const disableHotReload = process.env.DISABLE_HOT_RELOAD === "true";

module.exports = {
  webpack: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
    configure: (webpackConfig) => {
      // Disable hot reload and watch mode if specified
      if (disableHotReload) {
        // Remove HMR plugins
        webpackConfig.plugins = webpackConfig.plugins.filter(
          (plugin) => plugin.constructor.name !== "HotModuleReplacementPlugin"
        );

        // Disable file watching completely
        webpackConfig.watch = false;
        webpackConfig.watchOptions = {
          ignored: /.*/, // ignore all files (no watch)
        };
      } else {
        // Enable watch mode but ignore unnecessary folders
        webpackConfig.watchOptions = {
          ...webpackConfig.watchOptions,
          ignored: [
            "**/node_modules/**",
            "**/.git/**",
            "**/build/**",
            "**/dist/**",
            "**/coverage/**",
            "**/public/**",
          ],
        };
      }

      return webpackConfig;
    },
  },

  babel: {
    plugins: [], // no custom plugins for now
  },

  devServer: (devServerConfig) => {
    // Basic dev server tweaks
    devServerConfig.liveReload = !disableHotReload;
    devServerConfig.hot = !disableHotReload;
    devServerConfig.historyApiFallback = true;
    devServerConfig.client = {
      overlay: true, // shows error overlay in browser
      reconnect: true,
    };

    return devServerConfig;
  },
};
