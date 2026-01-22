import { useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
export default function Profile() {
  const router = useRouter();
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Image
        source={require("./avatar.png")}
        style={{
          width: 350,
          height: 350,
          borderRadius: 175,
          marginBottom: 120,
        }}
      />

      <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>
        Nguyễn Thanh Mạnh Hùng
      </Text>

      <Text style={{ color: "white", fontSize: 18, marginTop: 10 }}>
        Đại học Công Nghệ Kỹ Thuật TP.HCM
      </Text>
      <Pressable
        onPress={() => router.back()}
        style={{
          marginTop: 30,
          paddingVertical: 10,
          paddingHorizontal: 20,
          backgroundColor: "#444",
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 16 }}>Quay lại</Text>
      </Pressable>
    </View>
  );
}
