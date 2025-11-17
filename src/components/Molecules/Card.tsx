import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

import Button, { IBoutton } from '../Atoms/Button';

export interface ICard {
    title: string;
    urlImage: string;
    description: string;
    button: IBoutton;
}

const Card: React.FC<ICard> = ({ title, urlImage, description, button }) => {
    return (
        <View style={styles.card}>
            <Image source={{ uri: urlImage }} style={styles.image} resizeMode="cover" />
            <View style={styles.content}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
                <View style={styles.actions}>
                    <Button title={button.title} color={button.color} size={button.size} onClick={button.onClick} />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        overflow: 'hidden',
        margin: 12,
        // iOS shadow
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
        // Android elevation
        elevation: 3,
    },
    image: {
        width: '100%',
        height: 180,
    },
    content: {
        padding: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#111',
        marginBottom: 6,
    },
    description: {
        fontSize: 14,
        color: '#444',
    },
    actions: {
        marginTop: 12,
    },
});

export default Card;
