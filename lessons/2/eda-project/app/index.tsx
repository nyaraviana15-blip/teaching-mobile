import { useState } from "react";
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

// TODO 1: restrinja as situações aceitas pelo painel.
type SituacaoIndicador = "adequado" | "atencao";

interface IndicadorEDA {
  id: number;
  titulo: string;
  situacao: SituacaoIndicador;
  valor: number;
  unidade: string;
  descricao: string;
}

// Indicadores inteiramente fictícios e agregados, para uso didático.
const INDICADORES: IndicadorEDA[] = [
  {
    id: 1,
    titulo: "Frequência média",
    situacao: "adequado",
    valor: 88,
    unidade: "%",
    descricao: "Percentual simulado de presença nas aulas.",
  },
  {
    id: 2,
    titulo: "Atividades entregues",
    situacao: "adequado",
    valor: 3,
    unidade: "p.p.",
    descricao: "Variação simulada em pontos percentuais.",
  },
  {
    id: 3,
    titulo: "Estudantes em acompanhamento",
    situacao: "atencao",
    valor: 7,
    unidade: "estudantes",
    descricao: "Quantidade fictícia de acompanhamentos pedagógicos.",
  },
];

// TODO 2: a unidade acompanha o número, com espaço quando necessário.
function formatarValor(indicador: IndicadorEDA): string {
  if (indicador.unidade === "estudantes") {
    return `${indicador.valor} ${indicador.unidade}`;
  }
  return `${indicador.valor}${indicador.unidade}`;
}

type CartaoIndicadorProps = {
  indicador: IndicadorEDA;
};

function CartaoIndicador({ indicador }: CartaoIndicadorProps) {
  const emAtencao = indicador.situacao === "atencao";
  return (
    <View style={[styles.cartao, emAtencao && styles.cartaoAtencao]}>
      <Text style={styles.tituloCartao}>{indicador.titulo}</Text>
      <Text style={styles.valor}>{formatarValor(indicador)}</Text>
      <Text style={styles.situacao}>
        {emAtencao ? "Em atenção" : "Adequado"}
      </Text>
      <Text style={styles.descricao}>{indicador.descricao}</Text>
    </View>
  );
}

export default function Index() {
  const [somenteAtencao, setSomenteAtencao] = useState<boolean>(false);

  // TODO 3: o painel mostra todos ou apenas os indicadores em atenção.
  const indicadoresVisiveis = somenteAtencao
    ? INDICADORES.filter((indicador) => indicador.situacao === "atencao")
    : INDICADORES;

  // TODO 4: alterna o filtro a partir do estado anterior.
  function alternarFiltro(): void {
    setSomenteAtencao((atual) => !atual);
  }

  return (
    <SafeAreaView style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Text style={styles.marca}>IFMA · PAINEL DIDÁTICO</Text>
        <Text style={styles.titulo}>Permanência Estudantil</Text>
        <Text style={styles.introducao}>
          Indicadores fictícios e agregados, usados apenas em aula.
        </Text>

        <Pressable
          onPress={alternarFiltro}
          style={styles.botao}
          accessibilityRole="button"
        >
          <Text style={styles.textoBotao}>
            {somenteAtencao ? "Mostrar todos" : "Somente atenção"}
          </Text>
        </Pressable>

        {/* TODO 5: a contagem acompanha os cartões realmente visíveis. */}
        <Text style={styles.contagem}>
          {indicadoresVisiveis.length} de {INDICADORES.length} indicadores
        </Text>

        <View style={styles.lista}>
          {indicadoresVisiveis.map((indicador) => (
            <CartaoIndicador key={indicador.id} indicador={indicador} />
          ))}
        </View>

        <Text style={styles.aviso}>
          Dados fictícios: não representam estudantes, turmas ou setores reais.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  conteudo: {
    padding: 20,
    paddingBottom: 36,
  },
  marca: {
    color: "#B91C1C",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  titulo: {
    color: "#166534",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 6,
  },
  introducao: {
    color: "#334155",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 8,
  },
  botao: {
    backgroundColor: "#166534",
    borderRadius: 10,
    marginTop: 18,
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: 18,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
  contagem: {
    color: "#334155",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 14,
  },
  lista: {
    marginTop: 12,
  },
  cartao: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 12,
    padding: 16,
  },
  cartaoAtencao: {
    backgroundColor: "#FEF3C7",
    borderColor: "#B45309",
  },
  tituloCartao: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "700",
  },
  valor: {
    color: "#166534",
    fontSize: 26,
    fontWeight: "800",
    marginTop: 6,
  },
  situacao: {
    color: "#475569",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 4,
  },
  descricao: {
    color: "#475569",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  aviso: {
    color: "#64748B",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 20,
    textAlign: "center",
  },
});
