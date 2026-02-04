/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";
import { enableTailwind } from '@remotion/tailwind-v4';

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig(enableTailwind);

// WebGL (Three.js, Light Leaks等) を使用するための設定
// "angle" を使用することでMacでもLinuxでもGPUレンダリングが可能
Config.setChromiumOpenGlRenderer("angle");
