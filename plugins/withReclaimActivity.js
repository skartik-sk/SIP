const { withAndroidManifest } = require('@expo/config-plugins');

const RECLAIM_ACTIVITY = 'org.reclaimprotocol.inapp_rn_sdk.ReclaimActivity';

function addReclaimActivity(application) {
  if (!application.activity) application.activity = [];

  const exists = application.activity.some(
    (a) => a.$ && (a.$['android:name'] === RECLAIM_ACTIVITY || a.$['android:name'] === 'org.reclaimprotocol.inapp_sdk.ReclaimActivity')
  );

  if (!exists) {
    application.activity.push({
      $: {
        'android:name': RECLAIM_ACTIVITY,
        'android:exported': 'false'
      }
    });
  }
}

const withReclaimActivity = (config) => {
  return withAndroidManifest(config, (config) => {
    const manifest = config.modResults;
    const application = manifest.manifest.application[0];

    addReclaimActivity(application);

    config.modResults = manifest;
    return config;
  });
};

module.exports = withReclaimActivity;
