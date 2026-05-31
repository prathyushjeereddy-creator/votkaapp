// Expo Config Plugin for Votka native Android keyboard (InputMethodService).
// Runs during `expo prebuild` (triggered automatically by the build pipeline).
// Adds:
//  - AndroidManifest entries (service + permission + intent filter)
//  - res/xml/method.xml (IME metadata)
//  - Kotlin source for the InputMethodService

const {
  withAndroidManifest,
  withDangerousMod,
  AndroidConfig,
} = require("@expo/config-plugins");
const fs = require("fs");
const path = require("path");

const TEMPLATES_DIR = path.join(__dirname, "templates");

function readTemplate(name) {
  return fs.readFileSync(path.join(TEMPLATES_DIR, name), "utf8");
}

const withVotkaManifest = (config) => {
  return withAndroidManifest(config, (cfg) => {
    const manifest = cfg.modResults.manifest;
    const app = AndroidConfig.Manifest.getMainApplicationOrThrow(cfg.modResults);

    // Make sure <application> has a services array
    if (!app.service) app.service = [];

    const alreadyAdded = app.service.find(
      (s) => s.$ && s.$["android:name"] === ".VotkaKeyboardService"
    );
    if (!alreadyAdded) {
      app.service.push({
        $: {
          "android:name": ".VotkaKeyboardService",
          "android:label": "Votka Keyboard",
          "android:permission": "android.permission.BIND_INPUT_METHOD",
          "android:exported": "true",
        },
        "intent-filter": [
          {
            action: [{ $: { "android:name": "android.view.InputMethod" } }],
          },
        ],
        "meta-data": [
          {
            $: {
              "android:name": "android.view.im",
              "android:resource": "@xml/method",
            },
          },
        ],
      });
    }
    return cfg;
  });
};

const withVotkaResources = (config) => {
  return withDangerousMod(config, [
    "android",
    async (cfg) => {
      const androidRoot = cfg.modRequest.platformProjectRoot;
      const pkg =
        cfg.android && cfg.android.package ? cfg.android.package : "com.votka.keyboard";
      const pkgPath = pkg.split(".").join("/");

      // 1) res/xml/method.xml
      const xmlDir = path.join(androidRoot, "app/src/main/res/xml");
      fs.mkdirSync(xmlDir, { recursive: true });
      fs.writeFileSync(path.join(xmlDir, "method.xml"), readTemplate("method.xml"), "utf8");

      // 2) Kotlin service
      const javaDir = path.join(androidRoot, "app/src/main/java", pkgPath);
      fs.mkdirSync(javaDir, { recursive: true });
      let kotlin = readTemplate("VotkaKeyboardService.kt");
      kotlin = kotlin.replace(/__PACKAGE__/g, pkg);
      fs.writeFileSync(path.join(javaDir, "VotkaKeyboardService.kt"), kotlin, "utf8");

      return cfg;
    },
  ]);
};

module.exports = function withVotkaKeyboard(config) {
  config = withVotkaManifest(config);
  config = withVotkaResources(config);
  return config;
};
