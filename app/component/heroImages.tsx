import { View, Image, Dimensions } from 'react-native';
import PagerView from 'react-native-pager-view';
import React from 'react';

const { width } = Dimensions.get('window');

const images = [
  require('../../assets/images/Harrier.jpeg'),
  require('../../assets/images/civik.jpeg'),
  require('../../assets/images/brv_slider_new.png'),
];

const heroImages = () => {
  return (
    <View className="flex-1">
      <PagerView className="flex-1" initialPage={0}>
        {images.map((img, index) => (
          <View key={index} className="flex-1 justify-center items-center">
            <Image
              source={img}
              className="w-full h-64 rounded-lg"
              style={{ width: width }}
              resizeMode="cover"
            />
          </View>
        ))}
      </PagerView>
    </View>
  );
};

export default heroImages;
