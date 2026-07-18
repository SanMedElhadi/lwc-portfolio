// Custom webpack config merged into lwc-services for BOTH `build` and `watch`
// (wired via --webpack ./webpack.custom.js in package.json scripts).
const path = require('path');

// Enable synthetic shadow so the global SLDS stylesheet (linked in index.html)
// can style markup inside components (native shadow DOM would block it).
//
// IMPORTANT: @lwc/synthetic-shadow's `main` entry (index.js) is a no-op stub
// that only logs "cannot be imported via cjs". The real polyfill is the ESM
// build referenced by the package's `module` field. We must alias to THAT file,
// and to the version that matches the bundled LWC engine (1.18.0, under lwc/).
const ssPkgPath = require.resolve('@lwc/synthetic-shadow/package.json', {
  paths: [path.join(__dirname, 'node_modules', 'lwc')]
});
const ssPkg = require(ssPkgPath);
const syntheticShadow = path.join(
  path.dirname(ssPkgPath),
  ssPkg.module || ssPkg.main
);

module.exports = {
  resolve: {
    alias: {
      '@lwc/synthetic-shadow$': syntheticShadow
    },
    // error-overlay-webpack-plugin (dev server) imports Node's `querystring`,
    // which webpack 5 no longer polyfills. Harmless for production builds.
    fallback: {
      querystring: require.resolve('querystring-es3')
    }
  }
};
