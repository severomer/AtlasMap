import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PrivacyPolicy() {
    const { i18n } = useTranslation();
    const isTurkish = i18n.language === 'tr' || i18n.language.startsWith('tr');

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={28} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>
                    {isTurkish ? 'Gizlilik Politikası' : 'Privacy Policy'}
                </Text>
            </View>

            <ScrollView style={styles.content} contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>
                    {isTurkish ? 'Gizlilik Politikası' : 'Privacy Policy'}
                </Text>
                
                {isTurkish ? (
                    <>
                        <Text style={styles.text}>
                            Bu Gizlilik Politikası, AtlasMap uygulamasının kullanımınızla ilgili gizlilik uygulamalarımızı açıklamaktadır.
                        </Text>

                        <Text style={styles.sectionTitle}>1. Toplanan Veriler</Text>
                        <Text style={styles.text}>
                            AtlasMap uygulaması, kullanıcılarından hiçbir şekilde kişisel veri veya hassas bilgi (isim, e-posta adresi, cihaz kimliği, konum bilgisi vb.) toplamaz, saklamaz veya üçüncü taraflarla paylaşmaz. Uygulamayı kullanmak için herhangi bir hesap oluşturmanız veya giriş yapmanız gerekmez.
                        </Text>

                        <Text style={styles.sectionTitle}>2. Cihaz İzinleri</Text>
                        <Text style={styles.text}>
                            Uygulama temel işlevlerini yerine getirmesi haricinde cihazınızda ekstra bir izin (Kamera, Mikrofon, GPS, Rehber vb.) talep etmez.
                        </Text>

                        <Text style={styles.sectionTitle}>3. Üçüncü Taraf Bağlantıları</Text>
                        <Text style={styles.text}>
                            Uygulamamız bilgi amacıyla dış bağlantılar içerebilir. Bu sitelerin içeriklerinden ve gizlilik politikalarından sorumlu değiliz.
                        </Text>

                        <Text style={styles.sectionTitle}>4. Çocukların Gizliliği</Text>
                        <Text style={styles.text}>
                            Uygulamamız her yaş grubundan kullanıcıya hitap etmektedir, tüm yaşlardaki kullanıcılar uygulamamızı güvenle kullanabilirler.
                        </Text>

                        <Text style={styles.sectionTitle}>5. Değişiklikler</Text>
                        <Text style={styles.text}>
                            Uygulamaya eklenecek yeni özellikler sebebiyle bu Gizlilik Politikasında değişiklikler yapabiliriz. Bu durumda politikamız güncellenecektir.
                        </Text>
                    </>
                ) : (
                    <>
                        <Text style={styles.text}>
                            This Privacy Policy explains our practices regarding your use of the AtlasMap application.
                        </Text>

                        <Text style={styles.sectionTitle}>1. Data Collection</Text>
                        <Text style={styles.text}>
                            The AtlasMap application does not collect, store, or share any personal data or sensitive information (such as name, email address, device ID, location data, etc.) from its users. You are not required to create an account or log in to use the app.
                        </Text>

                        <Text style={styles.sectionTitle}>2. Device Permissions</Text>
                        <Text style={styles.text}>
                            The app does not request any extra permissions on your device (Camera, Microphone, GPS, Contacts, etc.) other than those required to perform its basic functions.
                        </Text>

                        <Text style={styles.sectionTitle}>3. Third-Party Links</Text>
                        <Text style={styles.text}>
                            Our application may contain external links for informational purposes. We are not responsible for the content and privacy policies of these sites.
                        </Text>

                        <Text style={styles.sectionTitle}>4. Children's Privacy</Text>
                        <Text style={styles.text}>
                            Our application is suitable for users of all age groups, and users of all ages can safely use our app.
                        </Text>

                        <Text style={styles.sectionTitle}>5. Changes to the Policy</Text>
                        <Text style={styles.text}>
                            We may make changes to this Privacy Policy due to new features being added to the app. In this case, our policy will be updated.
                        </Text>
                    </>
                )}
                
                <View style={styles.bottomPadding} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    backButton: {
        marginRight: 15,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 8,
        color: '#444',
    },
    text: {
        fontSize: 16,
        lineHeight: 24,
        color: '#555',
        marginBottom: 10,
    },
    bottomPadding: {
        height: 40,
    }
});
