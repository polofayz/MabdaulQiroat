// Metro configuration — следим только за папкой проекта, не за всей домашкой
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const config = getDefaultConfig(projectRoot);

// Ограничиваем зону watcher'а только проектом
config.watchFolders = [projectRoot];

// Не пытаться следить за системными папками
config.resolver.blockList = [
  /\/node_modules\/.cache\//,
];

module.exports = config;
