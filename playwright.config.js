const config = {
  testDir: './tests',
  timeout: 40 * 1000,

  expect: {
    timeout: 40 * 1000
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'on'   
  },
  use: {
  ignoreHTTPSErrors: true,
},
  // projects: [
  // { name: 'chromium', use: { browserName: 'chromium' } },
  // { name: 'firefox', use: { browserName: 'firefox' } },]
};

module.exports = config;
