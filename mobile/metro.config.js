const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Block the root node_modules from being resolved so Metro only uses
// the mobile/node_modules copy of react-native-svg (and other native libs),
// preventing "Tried to register two views with the same name" errors.
const rootNodeModules = path.resolve(__dirname, '..', 'node_modules');
config.resolver.blockList = [
  new RegExp(`^${rootNodeModules.replace(/[/\\]/g, '[\\/\\\\]')}.*$`),
];

module.exports = config;
