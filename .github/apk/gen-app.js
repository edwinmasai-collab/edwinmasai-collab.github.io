// Inatengeneza mradi wa Android (TWA) wa mfumo mmoja wa MASSAI HUB kutoka manifest yake
const {TwaManifest, TwaGenerator, ConsoleLog} = require('@bubblewrap/core');
const A = JSON.parse(process.env.APP);
(async () => {
  const m = await TwaManifest.fromWebManifest(process.env.MFURL || A.mfurl || `https://edwinmasai-collab.github.io/${A.slug}/${A.mf}`);
  m.packageId = A.pkg;
  m.name = A.name;
  m.launcherName = A.short;
  m.appVersionCode = +(process.env.VCODE || 1);
  m.appVersionName = process.env.VNAME || '1.0.0';
  m.fallbackType = 'customtabs';
  m.enableNotifications = false;
  m.signingKey = {path: './android.keystore', alias: 'massai'};
  await new TwaGenerator().createTwaProject('./app', m, new ConsoleLog('gen'));
  console.log('Mradi umetengenezwa:', A.pkg, m.startUrl);
})().catch(e => { console.error(e); process.exit(1); });
