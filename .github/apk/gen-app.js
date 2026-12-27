// Inatengeneza mradi wa Android (TWA) wa mfumo mmoja wa MASSAI HUB kutoka manifest yake
const {TwaManifest, TwaGenerator, ConsoleLog} = require('@bubblewrap/core');
const A = JSON.parse(process.env.APP);
(async () => {
  const m = A.manual ? new TwaManifest({
      packageId: A.pkg, host: A.manual.host, name: A.name, launcherName: A.short, display: 'standalone', orientation: 'default',
      themeColor: A.manual.theme, themeColorDark: A.manual.theme, navigationColor: A.manual.theme, navigationColorDark: A.manual.theme,
      navigationDividerColor: A.manual.theme, navigationDividerColorDark: A.manual.theme, backgroundColor: A.manual.theme,
      enableNotifications: false, startUrl: A.manual.startUrl, iconUrl: A.manual.icon, maskableIconUrl: A.manual.icon,
      splashScreenFadeOutDuration: 300, signingKey: {path: './android.keystore', alias: 'massai'}, appVersionName: '1.0.0', appVersionCode: 1,
      shortcuts: [], generatorApp: 'bubblewrap-cli', webManifestUrl: 'https://edwinmasai-collab.github.io/results-analyzer/manifest.json',
      fallbackType: 'customtabs', features: {}, alphaDependencies: {enabled: false}, enableSiteSettingsShortcut: true, isChromeOSOnly: false,
      isMetaQuest: false, fullScopeUrl: 'https://' + A.manual.host + '/', minSdkVersion: 21, protocolHandlers: [], fileHandlers: [], displayOverride: []
    }) : await TwaManifest.fromWebManifest(process.env.MFURL || A.mfurl || `https://edwinmasai-collab.github.io/${A.slug}/${A.mf}`);
  m.packageId = A.pkg;
  m.name = A.name;
  m.launcherName = A.short;
  m.appVersionCode = +(A.vcode || process.env.VCODE || 1);
  m.appVersionName = A.vname || process.env.VNAME || '1.0.0';
  m.fallbackType = 'customtabs';
  m.enableNotifications = false;
  m.signingKey = {path: './android.keystore', alias: 'massai'};
  await new TwaGenerator().createTwaProject('./app', m, new ConsoleLog('gen'));
  console.log('Mradi umetengenezwa:', A.pkg, m.startUrl);
})().catch(e => { console.error(e); process.exit(1); });
