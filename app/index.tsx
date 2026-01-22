import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { Image, Text, View } from "react-native";

export default function Splash() {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        router.push("/profile");
      }, 7000);

      return () => clearTimeout(timer);
    }, []),
  );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Image
        source={require("./logo.png")}
        style={{ width: 360, height: 360, borderRadius: 180 }}
      />
      <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>
        Chào mừng bạn đến với M7h!...
      </Text>
    </View>
  );
}
