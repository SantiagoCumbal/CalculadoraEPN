import * as Haptics from "expo-haptics";

export const vibrate = (type: "light" | "medium" | "heavy" = "light") => {
    switch (type) {
        case "medium":
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            break;
        case "heavy":
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            break;
        default:
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
};
