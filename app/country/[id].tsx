import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import InfoCard from '../../components/InfoCard';
import { continents } from '../../data/continents';

export default function CountryScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { t } = useTranslation();

    // Find country by ID across all continents
    const findCountry = () => {
        for (const continentId in continents) {
            const country = continents[continentId].countries?.find(c => c.id === id);
            if (country) {
                return { country, continent: continents[continentId] };
            }
        }
        return null;
    };

    const result = findCountry();

    if (!result) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{t('details.notFound')}</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Text style={styles.backButtonText}>{t('details.goBack')}</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const { country, continent } = result;

    return (
        <ScrollView style={[styles.container, { backgroundColor: continent.color }]} contentContainerStyle={styles.contentContainer}>
            <View style={styles.header}>
                <Text style={styles.flag}>{country.flag}</Text>
                <Text style={styles.title}>{t(`countries.${id}.name`)}</Text>
            </View>

            <View style={styles.statsContainer}>
                <View style={styles.statBox}>
                    <Text style={styles.statLabel}>{t('countryLabels.capital')}</Text>
                    <Text style={styles.statValue}>{t(`countries.${id}.capital`)}</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statLabel}>{t('countryLabels.population')}</Text>
                    <Text style={styles.statValue}>{t(`countries.${id}.population`)}</Text>
                </View>
                <View style={styles.statBox}>
                    <Text style={styles.statLabel}>{t('countryLabels.area')}</Text>
                    <Text style={styles.statValue}>{t(`countries.${id}.area`)}</Text>
                </View>
            </View>

            <InfoCard
                title={t('countryLabels.about')}
                content={t(`countries.${id}.description`)}
                emoji="📖"
            />

            <TouchableOpacity style={styles.backFab} onPress={() => router.back()}>
                <Text style={styles.backFabText}>← {t('details.goBack')}</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    flag: {
        fontSize: 80,
        marginBottom: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFF',
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 5,
    },
    statsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statBox: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 15,
        padding: 15,
        width: '48%',
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 5,
        fontWeight: 'bold',
    },
    statValue: {
        fontSize: 16,
        color: '#333',
        fontWeight: '600',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    errorText: {
        fontSize: 18,
        color: '#666',
        marginBottom: 20,
    },
    backButton: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 30,
        paddingVertical: 12,
        borderRadius: 25,
    },
    backButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    backFab: {
        marginTop: 30,
        backgroundColor: 'rgba(0,0,0,0.2)',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        alignSelf: 'center',
    },
    backFabText: {
        color: '#FFF',
        fontWeight: 'bold',
    },
});
