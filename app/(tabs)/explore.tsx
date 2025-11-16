import { StyleSheet } from 'react-native';

import { ExternalLink } from '@/components/external-link';

import CityPredictor from '@/components/method/_old_burntpredictor';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: '#353636' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Explore
        </ThemedText>
      </ThemedView>
      <ThemedText>Nesta página é possível validar o modelo de Machine Learning.</ThemedText>
      <CityPredictor/>
      <Collapsible title="Seleção de Cidades">
        <ThemedText>
          Esse projeto aborta a analise historia de dados das cidade de {' '}
          <ThemedText type="defaultSemiBold">Ariranha</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Barretos</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Bebedouro</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Catanduva</ThemedText>,{' '}
          <ThemedText type="defaultSemiBold">Jales</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">José Bonifácio</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Lins</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Mirassol</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Monte Aprazível</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Nova Granada</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Presidente Prudente</ThemedText> ,{' '}
          <ThemedText type="defaultSemiBold">Votuporanga</ThemedText> .{' '}
        </ThemedText>
        <ThemedText>
          São incluido dados de integrados dados de sensores ambientais, históricos de queimadas e informações climáticas do Instituto Nacional de Pesquisas Espaciais (INPE), 
          defesa civil do Estado de São Paulo, Centro Gestor e Operacional do Sistema de Proteção da Amazônia (CENSIPAM), Instituto Nacional de Meteorologia (INMET), 
          Centro Integrado de Informações Agrometereológicas (CIIAGRO) e Companhia Ambiental do Estado de São Paulo (CETESB)
        </ThemedText>
        <ExternalLink href="https://terrabrasilis.dpi.inpe.br/queimadas/situacao-atual/situacao_atual/">
          <ThemedText type="link">Dados Brasileiros da Situação Atual - Programa Queimadas (INPE)</ThemedText>
        </ExternalLink>
      </Collapsible>

      <Collapsible title="Chuva (mm)">
        <ThemedText>
          Quantidade de precipitação acumulada. Menor chuva aumenta o risco de vegetação seca e queimadas.{' '}
        </ThemedText>
      </Collapsible>

            <Collapsible title="Pressão (mB)">
        <ThemedText>
          Pressão atmosférica local. Quedas de pressão podem indicar mudanças que favorecem ventos e tempo seco.{' '}
        </ThemedText>
      </Collapsible>

      <Collapsible title="Temperatura (°C)">
        <ThemedText>
          Temperaturas altas deixam o solo e a vegetação mais secos, aumentando o risco de incêndios.{' '}
        </ThemedText>
      </Collapsible>

      <Collapsible title="Ponto de Orvalho (°C)">
        <ThemedText>
          Mede quanto de umidade existe no ar. Valores baixos indicam ar seco e maior chance de combustão.{' '}
        </ThemedText>
      </Collapsible>

      
      <Collapsible title="Umidade (%)">
        <ThemedText>
          Nível de umidade relativa do ar. Quanto mais baixa, mais facilmente a vegetação pega fogo.{' '}
        </ThemedText>
      </Collapsible>

            
      <Collapsible title="Vento (m/s)">
        <ThemedText>
          Velocidade do vento. Ventos fortes espalham rapidamente focos de incêndio e aumentam o risco.{' '}
        </ThemedText>
      </Collapsible>

                  
      <Collapsible title="Radiação (Kj/m²)">
        <ThemedText>
          Quantidade de energia solar recebida. Maior radiação intensifica o calor e resseca a vegetação.{' '}
          <ThemedText type="defaultSemiBold">w</ThemedText> in the terminal running this project.
        </ThemedText>
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
});
