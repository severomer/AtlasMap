import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import WorldMap, { WorldMapRef } from '../components/WorldMap';

export default function Index() {
    const [showMountains, setShowMountains] = useState(false);
    const [showAnimals, setShowAnimals] = useState(false);
    const [showCities, setShowCities] = useState(false);
    const [showLandmarks, setShowLandmarks] = useState(false);
    const [settingsVisible, setSettingsVisible] = useState(false);
    const mapRef = useRef<WorldMapRef>(null);
    const { t, i18n } = useTranslation();

    const handleReset = () => {
        mapRef.current?.reset();
    };

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        setSettingsVisible(false);
    };

    return (
        <View style={styles.container}>
            {/* Settings Button */}
            <TouchableOpacity
                style={styles.settingsButton}
                onPress={() => setSettingsVisible(true)}
            >
                <Ionicons name="settings-outline" size={28} color="#FFF" />
            </TouchableOpacity>

            <Text style={styles.title}>{t('app.title')}</Text>
            <Text style={styles.subtitle}>{t('app.subtitle')}</Text>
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
                            {showMountains ? t('controls.hideMountains') : t('controls.mountains')}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, showAnimals && styles.toggleButtonActive]}
                        onPress={() => setShowAnimals(!showAnimals)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🐘</Text>
                        <Text style={[styles.toggleText, showAnimals && styles.toggleTextActive]}>
                            {showAnimals ? t('controls.hideAnimals') : t('controls.animals')}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, showCities && styles.toggleButtonActive]}
                        onPress={() => setShowCities(!showCities)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🏙️</Text>
                        <Text style={[styles.toggleText, showCities && styles.toggleTextActive]}>
                            {showCities ? t('controls.hideCities') : t('controls.cities')}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, showLandmarks && styles.toggleButtonActive]}
                        onPress={() => setShowLandmarks(!showLandmarks)}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🏛️</Text>
                        <Text style={[styles.toggleText, showLandmarks && styles.toggleTextActive]}>
                            {showLandmarks ? t('controls.hideLandmarks') : t('controls.landmarks')}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.toggleButton, styles.resetButton]}
                        onPress={handleReset}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.toggleIcon}>🔄</Text>
                        <Text style={styles.toggleText}>{t('app.reset')}</Text>
                    </TouchableOpacity>
                </ScrollView>
            </View>

            {/* Language Selection Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={settingsVisible}
                onRequestClose={() => setSettingsVisible(false)}
            >
                <Pressable
                    style={styles.modalOverlay}
                    onPress={() => setSettingsVisible(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{t('app.selectLanguage')}</Text>

                        <TouchableOpacity
                            style={[styles.langOption, i18n.language === 'en' && styles.langOptionActive]}
                            onPress={() => changeLanguage('en')}
                        >
                            <Text style={styles.langEmoji}>🇺🇸</Text>
                            <Text style={styles.langText}>English</Text>
                            {i18n.language === 'en' && <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />}
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.langOption, (i18n.language === 'tr' || i18n.language.startsWith('tr')) && styles.langOptionActive]}
                            onPress={() => changeLanguage('tr')}
                        >
                            <Text style={styles.langEmoji}>🇹🇷</Text>
                            <Text style={styles.langText}>Türkçe</Text>
                            {(i18n.language === 'tr' || i18n.language.startsWith('tr')) && <Ionicons name="checkmark-circle" size={24} color="#4CAF50" />}
                        </TouchableOpacity>

                        <View style={{ width: '100%', height: 1, backgroundColor: '#E0E0E0', marginVertical: 10 }} />

                        <TouchableOpacity
                            style={styles.langOption}
                            onPress={() => {
                                setSettingsVisible(false);
                                router.push('/privacy');
                            }}
                        >
                            <Ionicons name="shield-checkmark-outline" size={24} color="#555" style={{ marginRight: 15 }} />
                            <Text style={styles.langText}>{i18n.language === 'en' ? 'Privacy Policy' : 'Gizlilik Politikası'}</Text>
                            <Ionicons name="chevron-forward" size={24} color="#CCC" />
                        </TouchableOpacity>
                    </View>
                </Pressable>
            </Modal>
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
    },
    settingsButton: {
        position: 'absolute',
        top: 60,
        right: 20,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.2)',
        padding: 10,
        borderRadius: 25,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 25,
        width: '80%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    langOption: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        backgroundColor: '#F5F5F5',
    },
    langOptionActive: {
        backgroundColor: '#E8F5E9',
        borderWidth: 1,
        borderColor: '#4CAF50',
    },
    langEmoji: {
        fontSize: 24,
        marginRight: 15,
    },
    langText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        flex: 1,
    }
});
