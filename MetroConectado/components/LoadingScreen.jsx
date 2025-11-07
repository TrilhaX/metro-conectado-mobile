import React from 'react';
import { ActivityIndicator, Text, ImageBackground, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import LoadingImage from '../assets/images/LoadingImage.png';

export default function LoadingScreen() {
    return (
        <View style={styles.container}>
            <StatusBar hidden={true} />
            <View style={styles.topContainer}>
                <ImageBackground
                    source={LoadingImage}
                    style={styles.splashContainer}
                    resizeMode="contain"
                />
            </View>

            <View style={styles.bottomContainer}>
                <Text style={styles.loadingText}>METRÔ + CONECTADO</Text>
                <Text style={styles.loadingSecText}>
                    Serviço de alerta para congestionamento de metrôs
                </Text>
                <ActivityIndicator size="large" color="#fff" style={{ marginTop: 25 }} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    topContainer: {
        flex: 2,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
    },
    splashContainer: {
        width: '100%',
        height: '80%',
    },
    bottomContainer: {
        flex: 1,
        backgroundColor: '#1abc9c',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    loadingText: {
        color: '#fff',
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 8,
    },
    loadingSecText: {
        color: '#e8fdf9',
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 15,
    },
});
