exports.config = {
    runner: 'local',

    // Specs
    specs: [
        './test/specs/**/*.spec.js'
    ],

    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'emulator-5554',
        'appium:automationName': 'UiAutomator2',
        'appium:app': 'C:\\Users\\FelixDD\\Desktop\\Android.SauceLabs.Mobile.Sample.app.2.7.1.apk',
        'appium:appPackage': 'com.swaglabsmobileapp',
        'appium:appActivity': 'com.swaglabsmobileapp.MainActivity',
        'appium:appWaitActivity': 'com.swaglabsmobileapp.SplashActivity,com.swaglabsmobileapp.MainActivity',
        'appium:autoGrantPermissions': true,
        'appium:newCommandTimeout': 300
    }],

    logLevel: 'info',

    framework: 'mocha',
    mochaOpts: {
    ui: 'bdd',
    timeout: 60000
    },

    expect: {
        wait: 10000,
        interval: 500
    },

    waitforTimeout: 10000,

    reporters: ['spec'],

    port: 4723,
    path: '/',
};