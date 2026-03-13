import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface InfoCardProps {
    title: string;
    content: string;
    emoji?: string;
    backgroundColor?: string;
}

export default function InfoCard({ title, content, emoji, backgroundColor = '#FFF' }: InfoCardProps) {
    return (
        <View style={[styles.card, { backgroundColor }]}>
            <View style={styles.header}>
                {emoji && <Text style={styles.emoji}>{emoji}</Text>}
                <Text style={styles.title}>{title}</Text>
            </View>
            <Text style={styles.content}>{content}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 20,
        padding: 20,
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 5,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.5)',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    emoji: {
        fontSize: 28,
        marginRight: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    content: {
        fontSize: 18,
        color: '#555',
        lineHeight: 26,
    },
});
