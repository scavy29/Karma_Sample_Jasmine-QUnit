module.exports = function (config) {
  config.set({
    basePath: '',

    hostname: 'bs-local.com',

    frameworks: ['jasmine'],

    plugins: ['karma-jasmine', 'karma-browserstack-launcher'],
    // plugins: ['karma-qunit', 'karma-browserstack-launcher'],

    files: [
      'src/**/*.js',
      'test/**/*.spec.js'
    ],

    exclude: [],

    preprocessors: {},

    reporters: ['progress', 'BrowserStack'],

    port: 9876,

    colors: true,

    logLevel: config.LOG_INFO,

    autoWatch: true,

    browserStack: {
      username: process.env.BROWSERSTACK_USERNAME,
      accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
      build: "Karma_Build:iOS",
      // build: "Karma_Build:Desktop and Android",
      apiClientEndpoint: 'https://api.browserstack.com'
    },

    // define browsers
    customLaunchers: {
      bs_iphone15: {
        base: 'BrowserStack',
        device: 'iPhone 15',
        os: 'ios',
        real_mobile: true,
        os_version: '17.0'
      },
      bs_iphone16: {
        base: 'BrowserStack',
        device: 'iPhone 16',
        os: 'ios',
        real_mobile: true,
        os_version: '18.0'
      },
      bs_iphone17: {
        base: 'BrowserStack',
        device: 'iPhone 17',
        os: 'ios',
        real_mobile: true,
        os_version: '26.0'
      },
      bs_android: {
        base: 'BrowserStack',
        device: 'Samsung Galaxy S25',
        os: 'android',
        real_mobile: true,
        os_version: '15.0'
      },
      bs_chrome_win: {
        base: 'BrowserStack',
        browser: 'Chrome',
        browser_version: 'latest',
        os: 'Windows',
        os_version: '11'
      },
      bs_safari_mac: {
        base: 'BrowserStack',
        browser: 'Safari',
        browser_version: 'latest',
        os: 'OS X',
        os_version: 'Sonoma'
      }
    },

    // browsers: ['bs_chrome_win','bs_safari_mac','bs_android'],
    browsers: ['bs_iphone15','bs_iphone16','bs_iphone17'],

    // singleRun: false,
    singleRun: true,
    autoWatch: false,
    concurrency: Infinity
  });
};
