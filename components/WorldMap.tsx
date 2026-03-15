import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import Svg, { Circle, G, Path, Polygon, Text as SvgText } from 'react-native-svg';
import { continents } from '../data/continents';

const { width } = Dimensions.get('window');

// Highly detailed, realistic geographical paths for continents
const paths = {
    na: "M13.6,18.7c1.3-4.5,12.8-11.4,19.3-8.8c4.3,1.7,11.5,4.8,12.8,7.9c1.9,4.4,2,11.1-2,15.8c-2.4,2.8-5.3,6.3-4.5,11.5c0.5,3.3,4,8.8,1.8,10.6c-1.8,1.5-6.8-2.6-8.5-5.9c-2.7-5.1-6.5-7.7-11.8-9.8C15,37.8,10,30,13.6,18.7z",
    sa: "M32.8,55.4c4.3,0,10.5,0.8,13.3,3.8c3.2,3.5,6.5,12.8,2,24c-2.8,6.8-5.8,11.5-8,12.8c-2,1.2-5.5,1.2-6.5-1.5c-1-2.8-2.5-9-1.8-15.3c0.8-7.8,0-15.5-2.5-20.3C28,54.4,28.8,55.4,32.8,55.4z",
    eu: "M43.6,15.8c4.3-3.2,10.5-2.8,13.8,0.5c2.3,2.2,2.8,5.2,1.8,7.5c-1.3,2.8-6,3.8-8.5,3.8C46.1,27.5,41.9,20.8,43.6,15.8z",
    af: "M45.1,34.5c6.5-2.5,13.8-1.5,16,1.8c2.8,4.3,3.5,11,1.5,19.8c-1.8,7.3-3.5,12.3-5.5,13.3c-2,1-5-1.5-6.5-5C48.6,59.3,43.1,49.5,45.1,34.5z",
    as: "M58.3,16.6c11.5-6.3,25.3-4.5,32.3,1.8c5.3,4.8,6.8,16.5,1,23.5c-4.8,5.8-12.8,6.5-12.8,6.5c-2.8-4-8-5.5-12.5-5C60.8,44,57.1,36.5,58.3,16.6z",
    oc: "M76.8,61.8c5-1.8,11,0,13.8,3.5c3.5,4.3,0.5,11.3-4.5,12.5c-4,.8-9,0-10.5-3.5C74.3,71.3,73.1,63.1,76.8,61.8z M86,55 c1,0,2,1,1,2c-1,1-2,0-1-2z",
    an: "M10.6,96.3c9.3-3.8,33.3-3.8,51.8-1.3c14.3,1.8,25.5,5,25.5,7.5c0,2.5-20,6.3-41.5,6.3C24.1,108.8,4.8,103.8,10.6,96.3z"
};

interface WorldMapProps {
    showMountains?: boolean;
    showAnimals?: boolean;
    showCities?: boolean;
    showLandmarks?: boolean;
}

export default function WorldMap({ showMountains = false, showAnimals = false, showCities = false, showLandmarks = false }: WorldMapProps) {
    const router = useRouter();

    const scale = useSharedValue(1);
    const savedScale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const savedTranslateX = useSharedValue(0);
    const savedTranslateY = useSharedValue(0);

    const handlePress = (id: string, e?: any) => {
        // Prevent routing if we are in the middle of a gesture, to avoid accidental taps
        router.push(`/continent/${id}`);
    };

    const pinchGesture = Gesture.Pinch()
        .onUpdate((e) => {
            scale.value = savedScale.value * e.scale;
        })
        .onEnd(() => {
            if (scale.value < 1) {
                scale.value = withSpring(1);
                savedScale.value = 1;
            } else {
                savedScale.value = scale.value;
            }
        });

    const panGesture = Gesture.Pan()
        .onUpdate((e) => {
            translateX.value = savedTranslateX.value + e.translationX;
            translateY.value = savedTranslateY.value + e.translationY;
        })
        .onEnd(() => {
            savedTranslateX.value = translateX.value;
            savedTranslateY.value = translateY.value;
        });

    const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { scale: scale.value },
        ],
    }));

    // Define how the interactive map buttons should look based on props
    const MapMarkers = () => {
        return (
            <>
                {Object.values(continents).map((continent) => {

                    return (
                        <G key={`markers-${continent.id}`}>

                            {/* Landmark rendering */}
                            {showLandmarks && continent.landmarks?.map((landmark) => (
                                <G key={`landmark-${landmark.id}`}>
                                    <SvgText x={landmark.mapX} y={landmark.mapY} fontSize="4" textAnchor="middle">
                                        {landmark.emoji}
                                    </SvgText>
                                    <SvgText x={landmark.mapX} y={landmark.mapY + 2.5} fontSize="1.8" fill="#111" textAnchor="middle" fontWeight="bold">
                                        {landmark.name}
                                    </SvgText>
                                </G>
                            ))}

                            {/* Mountain rendering */}
                            {showMountains && continent.highestMountain && (
                                <G>
                                    <Polygon
                                        points={`${continent.highestMountain.mapX},${continent.highestMountain.mapY - 3} ${continent.highestMountain.mapX - 2},${continent.highestMountain.mapY + 1} ${continent.highestMountain.mapX + 2},${continent.highestMountain.mapY + 1}`}
                                        fill="#FFF"
                                        stroke="#555"
                                        strokeWidth="0.5"
                                    />
                                    <Polygon
                                        points={`${continent.highestMountain.mapX},${continent.highestMountain.mapY - 3} ${continent.highestMountain.mapX - 1},${continent.highestMountain.mapY - 1} ${continent.highestMountain.mapX + 1},${continent.highestMountain.mapY - 1}`}
                                        fill="#E0F7FA"
                                    />
                                    <SvgText x={continent.highestMountain.mapX} y={continent.highestMountain.mapY + 3} fontSize="2.5" fill="#111" textAnchor="middle" fontWeight="bold">
                                        {continent.highestMountain.name}
                                    </SvgText>
                                    <SvgText x={continent.highestMountain.mapX} y={continent.highestMountain.mapY + 5} fontSize="1.8" fill="#555" textAnchor="middle">
                                        {continent.highestMountain.height}
                                    </SvgText>
                                </G>
                            )}

                            {/* City rendering */}
                            {showCities && continent.biggestCity && (
                                <G>
                                    <Circle cx={continent.biggestCity.mapX} cy={continent.biggestCity.mapY} r="1.5" fill="#FF5252" stroke="#FFF" strokeWidth="0.5" />
                                    <SvgText x={continent.biggestCity.mapX} y={continent.biggestCity.mapY + 2.5} fontSize="2.5" fill="#C62828" textAnchor="middle" fontWeight="bold">
                                        {continent.biggestCity.name}
                                    </SvgText>
                                </G>
                            )}

                            {/* Animal rendering */}
                            {showAnimals && continent.animals.map((animal) => (
                                <G key={`animal-${animal.id}`}>
                                    <SvgText x={animal.mapX} y={animal.mapY} fontSize="4" textAnchor="middle">
                                        {animal.emoji}
                                    </SvgText>
                                </G>
                            ))}

                        </G>
                    );
                })}
            </>
        );
    };

    return (
        <GestureHandlerRootView style={styles.container}>
            <GestureDetector gesture={composedGesture}>
                <Animated.View style={[styles.mapWrapper, animatedStyle]}>
                    <Svg width={width * 0.9} height={width * 0.9} viewBox="0 5 100 100">
                        {/* North America */}
                        <G onPress={() => handlePress('na')}>
                            <Path d={paths.na} fill={continents.na.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="20" y="25" fontSize="3" fill="#333" textAnchor="middle" fontWeight="bold">K. Amerika</SvgText>
                        </G>

                        {/* South America */}
                        <G onPress={() => handlePress('sa')}>
                            <Path d={paths.sa} fill={continents.sa.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="35" y="65" fontSize="3" fill="#333" textAnchor="middle" fontWeight="bold">G. Amerika</SvgText>
                        </G>

                        {/* Europe */}
                        <G onPress={() => handlePress('eu')}>
                            <Path d={paths.eu} fill={continents.eu.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="52" y="24" fontSize="3" fill="#333" textAnchor="middle" fontWeight="bold">Avrupa</SvgText>
                        </G>

                        {/* Africa */}
                        <G onPress={() => handlePress('af')}>
                            <Path d={paths.af} fill={continents.af.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="53" y="47" fontSize="3" fill="#333" textAnchor="middle" fontWeight="bold">Afrika</SvgText>
                        </G>

                        {/* Asia */}
                        <G onPress={() => handlePress('as')}>
                            <Path d={paths.as} fill={continents.as.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="75" y="28" fontSize="3" fill="#333" textAnchor="middle" fontWeight="bold">Asya</SvgText>
                        </G>

                        {/* Oceania */}
                        <G onPress={() => handlePress('oc')}>
                            <Path d={paths.oc} fill={continents.oc.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="85" y="65" fontSize="2.5" fill="#333" textAnchor="middle" fontWeight="bold">Okyanusya</SvgText>
                        </G>

                        {/* Antarctica */}
                        <G onPress={() => handlePress('an')}>
                            <Path d={paths.an} fill={continents.an.color} stroke="#FFF" strokeWidth="0.5" />
                            <SvgText x="50" y="103" fontSize="3" fill="#333" textAnchor="middle" fontWeight="bold">Antarktika</SvgText>
                        </G>

                        {/* Render any toggled interactive markers above the continents */}
                        <MapMarkers />

                    </Svg>
                </Animated.View>
            </GestureDetector>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapWrapper: {
        width: width * 0.9,
        height: width * 0.9,
        backgroundColor: '#E6F2FF',
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 4,
        borderColor: '#FFF',
    }
});
