const path = require("path");

module.exports = {
  mode: "production",
  entry: {
    "entry-light": "./src/entry-light.js",
    "entry-heavy": "./src/entry-heavy.js",
  },
  output: {
    path: path.resolve(__dirname, "dist/rspack"),
    filename: "[name].js",
  },
  optimization: {
    splitChunks: { chunks: "all" },
    usedExports: true,
  },
  devtool: false,
};
