import AsyncStorage from "@react-native-async-storage/async-storage";

let appLanguage = "en"; // default (fallback)

// 🔹 Call this before app starts
export const initFonts = async () => {
  try {
    const lang = await AsyncStorage.getItem("@Language");
    appLanguage = lang || "en";
    console.log("📌 Language loaded:", appLanguage);
  } catch (e) {
    console.log("Error loading language:", e);
  }
};

const isEnglish = () => appLanguage === "en";

const Fonts = {
  Montserrat_Black: "Montserrat-Black",
  Montserrat_BlackItalic: "Montserrat-BlackItalic",
  Montserrat_Bold: "Montserrat-Bold",
  Montserrat_BoldItalic: "Montserrat-BoldItalic",
  Montserrat_ExtraBold: "Montserrat-ExtraBold",
  Montserrat_ExtraBoldItalic: "Montserrat-ExtraBoldItalic",
  Montserrat_ExtraLight: "Montserrat-ExtraLight",
  Montserrat_ExtraLightItalic: "Montserrat-ExtraLightItalic",
  Montserrat_Italic: "Montserrat-Italic",
  Montserrat_Light: "Montserrat-Light",
  Montserrat_LightItalic: "Montserrat-LightItalic",
  Montserrat_MediumItalic: "Montserrat-MediumItalic",

  // // 🔹 Conditional Fonts with logging
  // get Montserrat_Regular() {
  //   const font = isEnglish()
  //     ? "Montserrat-Regular"
  //     : "HelveticaNeueLTArabic-Bold";
  //   console.log("🎨 Montserrat_Regular ->", font);
  //   return font;
  // },
  // get Montserrat_SemiBold() {
  //   const font = isEnglish()
  //     ? "Montserrat-SemiBold"
  //     : "HelveticaNeueLTArabic-Bold";
  //   console.log("🎨 Montserrat_SemiBold ->", font);
  //   return font;
  // },
  // get Montserrat_Medium() {
  //   const font = isEnglish()
  //     ? "Montserrat-Medium"
  //     : "HelveticaNeueLTArabic-Bold";
  //   console.log("🎨 Montserrat_Medium ->", font);
  //   return font;
  // },

  Montserrat_Regular: "HelveticaNeueLTArabic-Bold",
  Montserrat_SemiBold: "HelveticaNeueLTArabic-Bold",
  Montserrat_Medium: "HelveticaNeueLTArabic-Bold",

  Montserrat_SemiBoldItalic: "Montserrat-SemiBoldItalic",
  Montserrat_Thin: "Montserrat-Thin",
  Montserrat_ThinItalic: "Montserrat-ThinItalic",

  HelveticaNeueLTArabic_Bold: "HelveticaNeueLTArabic-Bold",
  HelveticaNeueLTArabic_Light: "HelveticaNeueLTArabic-Light",
  HelveticaNeueLTArabic_Roman: "HelveticaNeueLTArabic-Roman",
};

export default Fonts;
