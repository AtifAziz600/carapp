import { View, Image, Dimensions, Animated, StyleSheet, Text, TouchableOpacity } from 'react-native';
import PagerView, { PagerViewOnPageScrollEvent } from 'react-native-pager-view';
import React, { useRef, useCallback, useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Sample data with images and text content
const carouselData = [
  {
    id: 1,
    image: require('../../assets/images/Harrier.jpeg'),
    title: 'Premium Harrier',
    description: 'Experience luxury and performance',
    cta: 'Explore Now',
  },
  {
    id: 2,
    image: require('../../assets/images/civik.jpeg'),
    title: 'Sporty Civic',
    description: 'Style that commands attention',
    cta: 'Discover',
  },
  {
    id: 3,
    image: require('../../assets/images/brv_slider_new.png'),
    title: 'Family BR-V',
    description: 'Spacious and versatile for your adventures',
    cta: 'Learn More',
  },
];

const Carousel = () => {
    const position = useRef(new Animated.Value(0)).current;
    const [currentPage, setCurrentPage] = useState(0);
    const pagerRef = useRef(null);

    const onPageScroll = useCallback((e: PagerViewOnPageScrollEvent) => {
        const { position: pos, offset } = e.nativeEvent;
        position.setValue(pos + offset);
    }, [position]);

    const onPageSelected = useCallback((e) => {
        setCurrentPage(e.nativeEvent.position);
    }, []);

    // Auto-play functionality
    useEffect(() => {
        const interval = setInterval(() => {
            if (pagerRef.current) {
                const nextPage = (currentPage + 1) % carouselData.length;
                pagerRef.current.setPage(nextPage);
            }
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, [currentPage]);

    const goToNextPage = () => {
        if (pagerRef.current) {
            const nextPage = (currentPage + 1) % carouselData.length;
            pagerRef.current.setPage(nextPage);
        }
    };

    const goToPrevPage = () => {
        if (pagerRef.current) {
            const prevPage = (currentPage - 1 + carouselData.length) % carouselData.length;
            pagerRef.current.setPage(prevPage);
        }
    };

    return (
        <View style={styles.container}>
            <PagerView
                ref={pagerRef}
                style={styles.pagerView}
                initialPage={0}
                onPageScroll={onPageScroll}
                onPageSelected={onPageSelected}
            >
                {carouselData.map((item, index) => {
                    const scale = position.interpolate({
                        inputRange: [index - 1, index, index + 1],
                        outputRange: [0.85, 1, 0.85],
                        extrapolate: 'clamp'
                    });

                    const opacity = position.interpolate({
                        inputRange: [index - 1, index, index + 1],
                        outputRange: [0.5, 1, 0.5],
                        extrapolate: 'clamp'
                    });

                    return (
                        <Animated.View key={item.id} style={[styles.slide, { transform: [{ scale }], opacity }]}>
                            <Image
                                source={item.image}
                                style={styles.image}
                                resizeMode="cover"
                            />
                            <View style={styles.content}>
                                <Text style={styles.title}>{item.title}</Text>
                                <Text style={styles.description}>{item.description}</Text>
                            </View>
                        </Animated.View>
                    );
                })}
            </PagerView>
        

            <View style={styles.pagination}>
                {carouselData.map((_, i) => {
                    const isActive = i === currentPage;
                    const width = position.interpolate({
                        inputRange: [i - 1, i, i + 1],
                        outputRange: [8, 20, 8],
                        extrapolate: 'clamp',
                    });
                    
                    const backgroundColor = position.interpolate({
                        inputRange: [i - 1, i, i + 1],
                        outputRange: ['#ccc', '#fff', '#ccc'],
                        extrapolate: 'clamp',
                    });
                    
                    return (
                        <Animated.View 
                            key={i} 
                            style={[
                                styles.dot, 
                                isActive && styles.activeDot,
                                { 
                                    width,
                                    backgroundColor 
                                }
                            ]} 
                        />
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 300,
        backgroundColor: 'white',
        borderRadius: 12,
        overflow: 'hidden',
        marginHorizontal: 16,
        marginVertical: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    pagerView: {
        flex: 1,
    },
    slide: {
        width: width,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    gradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '60%',
    },
    content: {
        position: 'absolute',
        bottom: 40,
        left: 30,
        right: 30,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: {width: -1, height: 1},
        textShadowRadius: 10
    },
    description: {
        fontSize: 16,
        color: 'white',
        marginBottom: 20,
        textShadowColor: 'rgba(0, 0, 0, 0.75)',
        textShadowOffset: {width: -1, height: 1},
        textShadowRadius: 10
    },
    ctaText: {
        color: 'white',
        fontWeight: '600',
        marginRight: 8,
    },
    ctaIcon: {
        marginLeft: 4,
    },
    pagination: {
        flexDirection: 'row',
        position: 'absolute',
        bottom: 15,
        alignSelf: 'center',
        alignItems: 'center',
    },
    dot: {
        height: 8,
        borderRadius: 4,
        marginHorizontal: 4,
        backgroundColor: '#ccc',
    },
    activeDot: {
        backgroundColor: '#fff',
    },
    arrow: {
        position: 'absolute',
        top: '50%',
        marginTop: -20,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    leftArrow: {
        left: 10,
    },
    rightArrow: {
        right: 10,
    },
});

export default Carousel;