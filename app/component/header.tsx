import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, DrawerActions } from "@react-navigation/native";
import { Image, TouchableOpacity, View, TextInput } from "react-native";

const HeaderSearch = () => {
  const navigation = useNavigation();

  return (
    <View className="bg-[#101828] px-4 pt-10 pb-3 border-b border-[#0F172B]">
      <View className="flex-row justify-between items-center w-full mb-4">
        <Image
          source={require("../../assets/images/logo.jpg")}
  className="w-16 h-16 rounded-full"
  resizeMode="cover"
        />

        <View className="flex-row items-center">
          <TouchableOpacity className="p-1.5 ml-3">
            <Ionicons name="notifications" size={22} color="#F5F5F5" />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
            className="p-1.5 ml-3"
          >
            <Ionicons name="menu" size={24} color="#F5F5F5" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View className="flex-row items-center bg-[#0F172B] rounded-lg px-3 py-2.5 w-full">
        <Ionicons name="search" size={18} color="#7F7F7F" className="mr-2" />
        <TextInput
          className="flex-1 text-[#F5F5F5] text-base"
          placeholder="Search for cars, brands..."
          placeholderTextColor="#7F7F7F"
        />
      </View>
    </View>
  );
};

export default HeaderSearch;
