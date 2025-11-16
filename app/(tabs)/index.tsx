import ExplorePredictor from '@/components/method/explore_burntpredictor';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#CF520F', dark: '#8C1C13' }}
      headerImage={
        <Image
          source={require('@/assets/images/geofogo-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Sobre o Projeto</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
      <ThemedText>Este Projeto Integrador IV tem como objetivo desenvolver um sistema inteligente para previsão,
    mapeamento e monitoramento de queimadas. O trabalho concentra-se na análise de condições 
    climáticas e ambientais que aumentam o risco de incêndios em vegetação, utilizando técnicas de 
    machine learning para aprimorar a detecção e antecipação desses eventos.</ThemedText>
        <ThemedText>
          O sistema <ThemedText type="defaultSemiBold">GeoFogo </ThemedText>
          integra dados de sensores ambientais IoT, históricos de queimadas e informações
    climáticas provenientes de instituições como INPE, Defesa Civil-SP, CENSIPAM, INMET, CIIAGRO e 
    CETESB, permitindo a construção de modelos mais eficazes e adaptativos.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Arquitetura</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>O sistema engloba todo o fluxo de coleta, processamento e armazenamento, garantindo 
    autonomia e disponibilidade. A metodologia aplicada é o Design Thinking, com apoio de uma 
    empresa do setor agrícola para definição de requisitos.</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Objetivo</ThemedText>
        <ThemedText>
          {`Validar um protótipo funcional capaz de prever riscos de queimadas com maior precisão, auxiliando na prevenção e mitigação de impactos ambientais.`}
        </ThemedText>
        <ThemedText type="subtitle">Previsão de Queimadas</ThemedText>
          <ExplorePredictor/>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
