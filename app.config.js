module.exports = {
  expo: {
    updates: {
      url: "https://u.expo.dev/bf6414f8-8793-416a-a967-8141f890fb15",
      fallbackToCacheTimeout: 0
    },
    runtimeVersion: "1.0.3",
    extra: {
      eas: {
        projectId: 'bf6414f8-8793-416a-a967-8141f890fb15'
      }
    },
    name: 'Orar con Jesús',
    owner: 'orar-con-jesus',
    slug: 'orarconjesus',
    version: '1.0.3',
    orientation: 'portrait',
    icon: './assets/images/android-chrome-512x512.png',
    userInterfaceStyle: 'light',
    splash: {
      image: './assets/images/app-store-1024pt@1x (1).png',
      resizeMode: 'contain',
      backgroundColor: '#ffffff'
    },
    assetBundlePatterns: [
      '**/*'
    ],
    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.orarconjesus.app',
      buildNumber: "19"
    },
    android: {
      package: 'com.orarconjesus.app',
      versionCode: 19,
      adaptiveIcon: {
        foregroundImage: './assets/images/app-store-1024pt@1x.png',
        backgroundColor: '#ffffff'
      },
      permissions: [],
      softwareKeyboardLayoutMode: "pan",
      jsEngine: "hermes",
    },
    web: {
      favicon: './assets/images/favicon-32x32.png',
      bundler: 'metro'
    },
    plugins: [
      "expo-asset",
      'expo-font',
      'expo-router',
      [
        'expo-build-properties',
        {
          android: {
            compileSdkVersion: 35,
            targetSdkVersion: 35,
            buildToolsVersion: '35.0.0'
          }
        }
      ]
    ],
    scheme: 'orarconjesus',
    experiments: {
      tsconfigPaths: true
    },
  }
}; 