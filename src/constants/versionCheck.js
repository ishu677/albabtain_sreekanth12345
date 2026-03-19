import { Alert, Linking, Platform } from "react-native";
import VersionCheck from "react-native-version-check";
import { useTranslation } from "react-i18next";

// ❗ Important: Hooks like useTranslation() cannot be used outside React components directly
// So we'll refactor slightly to pass 't' into this function
export async function checkAppVersion(t) {
  try {
    const currentVersion = await VersionCheck.getCurrentVersion();
    const latestVersion = await VersionCheck.getLatestVersion();

    console.log("Current version:", currentVersion);
    console.log("Latest version on store:", latestVersion);

    const res = await VersionCheck.needUpdate({
      currentVersion,
      latestVersion,
    });

    if (res?.isNeeded) {
      Alert.alert(
        t("Update Available"),
        `${t("A new version of the app is available. Please update to continue.")} ${currentVersion} ${latestVersion}`,
        [
          {
            text: t("Update Now"),
            onPress: async () => {
              try {
                const storeUrl =
                  Platform.OS === "ios"
                    ? await VersionCheck.getAppStoreUrl()
                    : await VersionCheck.getPlayStoreUrl();

                console.log("Store URL:", storeUrl);

                if (storeUrl && typeof storeUrl === "string") {
                  Linking.openURL(storeUrl);
                } else {
                  Alert.alert(
                    t("Error"),
                    t("Unable to open the store page. Please update manually.")
                  );
                }
              } catch (e) {
                console.log("Error opening store URL:", e);
              }
            },
          },
          { text: t("Later"), style: "cancel" },
        ],
        { cancelable: false }
      );
    } else {
      console.log("App is up to date.");
    }
  } catch (error) {
    console.log("Version check failed:", error);
  }
}
