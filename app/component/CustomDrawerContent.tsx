import { DrawerContentScrollView, DrawerItemList, DrawerContentComponentProps } from "@react-navigation/drawer";
import { View, Text, Image } from "react-native";

export default function CustomDrawerContent(props: DrawerContentComponentProps) {
  return (
    <View className="flex-1">
              <View className="p-5 border-t border-gray-300 items-center">
        <Image
          source={require("../../assets/images/images.png")}
          className="w-20 h-20 mb-4 rounded-full"
          resizeMode="cover"
        />
        <Text className="text-gray-800 font-bold text-lg mb-1">
          John Doe
        </Text>
        <Text className="text-gray-600 text-sm mb-1">
          john.doe@example.com
        </Text>
        <Text className="text-gray-600 text-sm">
          +1 (555) 123-4567
        </Text>
      </View>
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
            <View className="p-5 border-t border-gray-300 items-center">
        <Image
          source={require("../../assets/images/logo.jpg")}
          className="w-12 h-12 mb-2 rounded-full"
          resizeMode="cover"
        />
        <Text className="text-gray-800 font-bold text-base">
          Car Corporation
        </Text>
      </View>
    </View>
  );
}