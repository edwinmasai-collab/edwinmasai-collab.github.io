// Inatengeneza mradi wa Android (TWA) wa MASSAI TRANSCRIBER kutoka manifest yake
const {TwaManifest, TwaGenerator, ConsoleLog} = require('@bubblewrap/core');
(async () => {
  const m = await TwaManifest.fromWebManifest('https://edwinmasai-collab.github.io/transcriber/manifest.json');
  m.packageId = 'io.github.edwinmasai_collab.transcriber';
  m.name = 'MASSAI TRANSCRIBER';
  m.launcherName = 'TRANSCRIBER';
  m.appVersionCode = 1;
  m.appVersionName = '1.0.0';
  m.signingKey = {path: './android.keystore', alias: 'transcriber'};
  await new TwaGenerator().createTwaProject('./app', m, new ConsoleLog('gen'));
  console.log('Mradi umetengenezwa');
})().catch(e => { console.error(e); process.exit(1); });
