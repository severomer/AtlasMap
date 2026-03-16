import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import InfoCard from '../../components/InfoCard';
import { continents } from '../../data/continents';

export default function ContinentScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { t } = useTranslation();

    const continent = typeof id === 'string' ? continents[id] : undefined;

    if (!continent) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{t('details.notFound')}</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Text style={styles.backButtonText}>{t('details.goBack')}</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView style={[styles.container, { backgroundColor: continent.color }]} contentContainerStyle={styles.contentContainer}>
            <Text style={styles.title}>{t(`continents.${id}.name`)}</Text>

            <InfoCard
                title={t('details.about')}
                content={t(`continents.${id}.description`)}
                emoji="🌍"
            />

            <InfoCard
                title={t('details.didYouKnow')}
                content={t(`continents.${id}.funFact`)}
                emoji="💡"
                backgroundColor="#FFF9C4"
            />

            <View style={styles.animalsSection}>
                <Text style={styles.sectionTitle}>{t('details.animals')} 🐾</Text>
                <View style={styles.animalsGrid}>
                    {continent.animals.map(animal => (
                        <View key={animal.id} style={styles.animalItem}>
                            <Text style={styles.animalEmoji}>{animal.emoji}</Text>
                            <Text style={styles.animalName}>{t(`continents.${id}.animals.${animal.id}`)}</Text>
                        </View>
                    ))}
                </View>
            </View>

            {continent.countries && continent.countries.length > 0 && (
                <View style={styles.countriesSection}>
                    <Text style={styles.sectionTitle}>{t('details.countries') || 'Ülkeler'} 🏳️</Text>
                    <View style={styles.countriesGrid}>
                        {continent.countries.map(country => (
                            <TouchableOpacity
                                key={country.id}
                                style={styles.countryButton}
                                onPress={() => router.push(`/country/${country.id}`)}
                            >
                                <Text style={styles.countryFlag}>{country.flag}</Text>
                                <Text style={styles.countryName}>{t(`countries.${country.id}.name`)}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
        paddingBottom: 40,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAFAFA',
    },
    errorText: {
        fontSize: 24,
        color: 'red',
        marginBottom: 20,
    },
    backButton: {
        backgroundColor: '#333',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 10,
    },
    backButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 42,
        fontWeight: '900',
        color: '#333',
        textAlign: 'center',
        marginVertical: 20,
        textShadowColor: 'rgba(255,255,255,0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    animalsSection: {
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
    },
    animalsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    animalItem: {
        width: '48%',
        backgroundColor: 'rgba(255,255,255,0.7)',
        borderRadius: 15,
        padding: 15,
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 2,
        borderColor: '#FFF',
    },
    animalEmoji: {
        fontSize: 50,
        marginBottom: 10,
    },
    animalName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    countriesSection: {
        marginTop: 20,
    },
    countriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: 15,
    },
    countryButton: {
        backgroundColor: '#FFF',
        borderRadius: 15,
        padding: 15,
        width: '48%',
        marginBottom: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    countryFlag: {
        fontSize: 40,
        marginBottom: 10,
    },
    countryName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
        textAlign: 'center',
    }
});
