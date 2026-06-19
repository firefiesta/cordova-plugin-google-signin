# cordova-plugin-google-signin

Google Sign-In plugin for Cordova applications on Android and iOS.

This fork is actively maintained by FireFiesta and modernized for current Cordova, Firebase and Google Sign-In requirements.

## FireFiesta Edition

This version is optimized for:

* Cordova Android 15+
* Android SDK 35 & 36
* Android Gradle Plugin (AGP) 8+
* Google Play Services 24+
* Firebase Authentication
* Ionic 7 / Ionic 8
* Angular 18 / Angular 19
* Xcode 16+
* Modern Google Sign-In SDKs
* Apple Silicon (M1/M2/M3/M4)

The plugin provides Google authentication for Android and iOS and supports retrieving:

* User ID
* Display Name
* Email Address
* Profile Picture URL
* Google ID Token

Android additionally supports Google One Tap Login.

## Improvements over the original plugin

### Android

* Full Cordova Android 15 compatibility
* Android SDK 36 support
* Automatic Google Services dependency management
* Configurable Google Services Gradle Plugin version
* Automatic generation of required Google Sign-In resources
* Improved compatibility with Firebase Authentication
* Improved compatibility with modern Android Gradle Plugin versions
* Better error reporting and debugging support

### iOS

* Updated Google Sign-In compatibility
* Improved compatibility with current Google Sign-In SDKs
* Apple Silicon support
* Xcode 16 compatibility
* Fixed ID Token serialization issues
* Improved Firebase Authentication interoperability

### Stability

* Modernized build configuration
* Improved Cordova integration
* Better compatibility with current Firebase projects
* Production-ready for Android SDK 35/36 deployments

## Migration from the original plugin

This fork is intended as a drop-in replacement for:

https://github.com/russmedia-digital/cordova-plugin-google-signin

Existing projects can usually migrate by removing the original plugin and installing the FireFiesta fork using the same CLIENT_ID and REVERSED_CLIENT_ID variables.

## Changelog

### v3.0.0

- Cordova Android 15 support
- Android SDK 36 support
- AGP 8 support
- Configurable Google Services plugin version
- Automatic Google Sign-In resource generation
- Improved Firebase compatibility
- Improved iOS token handling
- Various fixes and stability improvements