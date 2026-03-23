#!/bin/bash

echo "🔧 Patching Kotlin version for expo-module-gradle-plugin..."

PLUGIN_PATH="node_modules/expo-modules-core/expo-module-gradle-plugin/build.gradle.kts"

if [ -f "$PLUGIN_PATH" ]; then
  sed -i 's/kotlin("jvm") version "[^"]*"/kotlin("jvm") version "1.9.22"/' $PLUGIN_PATH
  echo "✅ Kotlin version updated to 1.9.22"
else
  echo "⚠️ Plugin file not found at $PLUGIN_PATH"
fi
