export default {
  input: {
    "entry-light": "src/entry-light.js",
    "entry-heavy": "src/entry-heavy.js",
  },
  output: {
    dir: "dist/rolldown",
    format: "es",
  },
  treeshake: {
    moduleSideEffects: id => !id.includes('heavy.js'),
  }
};
