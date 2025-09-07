import { View } from "react-native";
import Carousel from "../../component/Carousel";
import OurServices from "../../component/OurServices";

export default function Index() {
  return (
    <View className="flex bg-white">
      <Carousel />
      <OurServices/>
    </View>
  );
}
