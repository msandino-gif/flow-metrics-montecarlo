import { serverConfig } from './config.js';
import { createApp } from './createApp.js';

const app = createApp();

app.listen(serverConfig.port, () => {
  console.log(`Jira proxy listening on http://localhost:${serverConfig.port}`);
});
