const path = require('path');
module.exports = {
  // Tailwind scans these files for class names (path is relative to THIS file, so it works from any folder)
  content: [path.join(__dirname, '*.html')],
  theme: { extend: {} },
  plugins: [],
};
