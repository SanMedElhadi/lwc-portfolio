module.exports = {
  sourceDir: './src/client',
  moduleDir: './src/client/modules',
  resources: [
    { from: 'src/client/resources/site.css', to: 'dist/resources/site.css' },
    { from: 'src/client/resources/assets/styles', to: 'dist/resources/assets/styles' },
    { from: 'src/client/resources/assets/images', to: 'dist/resources/assets/images' },
    { from: 'src/client/resources/assets/icons', to: 'dist/resources/assets/icons' }
  ]
};
