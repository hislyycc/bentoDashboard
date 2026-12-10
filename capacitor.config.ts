import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.bentodashboard.app',
  appName: 'bentodashboard',
  webDir: 'dist',
  server: {
    url: 'http://localhost:5173',
  }
};

export default config;
