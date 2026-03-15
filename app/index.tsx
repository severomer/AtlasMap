import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WorldMap, { WorldMapRef } from '../components/WorldMap';

export default function Index() {
    const [showMountains, setShowMountains] = useState(false);
    const [showAnimals, setShowAnimals] = useState(false);
    const [showCities, setShowCities] = useState(false);
    const [showLandmarks, setShowLandmarks] = useState(false);
    const mapRef = useRef<WorldMapRef>(null);

    const handleReset = () => {
        mapRef.current?.reset();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Dünya Atlası</Text>
            <Text style={styles.subtitle}>Keşfetmek için bir kıtaya dokun!</Text>
            <View style={styles.mapContainer}>
                <WorldMap
                    ref={mapRef}
                    showMountains={showMountains}
                    showAnimals={showAnimals}
                    showCities={showCities}
                    showLandmarks={showLandmarks}
                />
            </View>

            {/* Floating Control Bar */}
            <View style={styles.controlBarContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.controlBar}>
                    <TouchableOpacity
                        style={[styles.toggleButton, showMountains && styles.toggleButtonActive]}
                        onPress={() => setShowMountains(!showMountains)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>⛰️</Text>
                        <Text style={[styles.toggleText, showMountains && styles.toggleTextActive]}>
                            {showMountains ? 'Dağları Gizle' : 'Dağlar'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, showAnimals && styles.toggleButtonActive]}
                        onPress={() => setShowAnimals(!showAnimals)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🐘</Text>
                        <Text style={[styles.toggleText, showAnimals && styles.toggleTextActive]}>
                            {showAnimals ? 'Hayvanları Gizle' : 'Hayvanlar'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, showCities && styles.toggleButtonActive]}
                        onPress={() => setShowCities(!showCities)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🏙️</Text>
                        <Text style={[styles.toggleText, showCities && styles.toggleTextActive]}>
                            {showCities ? 'Şehirleri Gizle' : 'Şehirler'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, showLandmarks && styles.toggleButtonActive]}
                        onPress={() => setShowLandmarks(!showLandmarks)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🏛️</Text>
                        <Text style={[styles.toggleText, showLandmarks && styles.toggleTextActive]}>
                            {showLandmarks ? 'Simgeleri Gizle' : 'Simgeler'}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, styles.resetButton]}
                        onPress={handleReset}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🔄</Text>
                        <Text style={styles.toggleText}>Sıfırla</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#87CEEB', // Sky blue ocean color
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#FFF',
        marginTop: 60,
        marginBottom: 10,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 3,
    },
    subtitle: {
        fontSize: 20,
        color: '#FFF',
        marginBottom: 40,
        fontWeight: '600',
    },
    mapContainer: {
        flex: 1,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBottom: 80, // Extra padding for the floating bar
    },
    controlBarContainer: {
        position: 'absolute',
        bottom: 40,
        width: '100%',
    },
    controlBar: {
        paddingHorizontal: 20,
        alignItems: 'center',
        gap: 15,
        flexDirection: 'row', // Added flexDirection row
    },
    toggleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    toggleButtonActive: {
        backgroundColor: '#4CAF50',
        borderColor: '#388E3C',
    },
    toggleIcon: {
        fontSize: 24,
        marginRight: 8,
    },
    toggleText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    toggleTextActive: {
        color: '#FFF',
    },
    resetButton: {
        backgroundColor: '#FF9800', // Orange for reset
        borderColor: '#F57C00',
    }
});
