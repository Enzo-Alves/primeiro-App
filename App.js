import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";

// ========== TELA DE LOGIN ==========
function TelaLogin({ onLogin }) {
  const [usuarios, setUsuarios] = useState([
    { nome: "Enzo", senha: "1234" },
  ]);
  const [novoUsuario, setNovoUsuario] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [loginNome, setLoginNome] = useState("");
  const [loginSenha, setLoginSenha] = useState("");
  const [mostrarCadastro, setMostrarCadastro] = useState(false);

  function fazerLogin() {
    const usuarioEncontrado = usuarios.find(
      (u) => u.nome === loginNome && u.senha === loginSenha
    );
    if (usuarioEncontrado) {
      onLogin(loginNome);
      setLoginNome("");
      setLoginSenha("");
    } else {
      Alert.alert("Erro", "Usuário ou senha incorretos");
    }
  }

  function cadastrarUsuario() {
    if (!novoUsuario.trim() || !novaSenha.trim()) {
      Alert.alert("Erro", "Preencha usuário e senha");
      return;
    }

    if (usuarios.length >= 5) {
      Alert.alert("Limite atingido", "Máximo de 5 usuários cadastrados.");
      return;
    }

    const usuarioExiste = usuarios.find((u) => u.nome === novoUsuario);
    if (usuarioExiste) {
      Alert.alert("Erro", "Usuário já existe");
      return;
    }

    setUsuarios([...usuarios, { nome: novoUsuario, senha: novaSenha }]);
    Alert.alert("Sucesso", "Usuário cadastrado! Agora faça login.");
    setNovoUsuario("");
    setNovaSenha("");
    setMostrarCadastro(false);
  }

  return (
    <ScrollView contentContainerStyle={styles.loginContainer}>
      <Text style={styles.loginTitulo}>⛽ Posto Certo</Text>
      <Text style={styles.loginSubtitulo}>Faça login para continuar</Text>

      {!mostrarCadastro ? (
        <View style={styles.loginCard}>
          <Text style={styles.loginLabel}>Usuário</Text>
          <TextInput
            style={styles.loginInput}
            placeholder="Digite seu usuário"
            value={loginNome}
            onChangeText={setLoginNome}
          />
          <Text style={styles.loginLabel}>Senha</Text>
          <TextInput
            style={styles.loginInput}
            placeholder="Digite sua senha"
            secureTextEntry
            value={loginSenha}
            onChangeText={setLoginSenha}
          />
          <TouchableOpacity style={styles.loginBotao} onPress={fazerLogin}>
            <Text style={styles.loginBotaoTexto}>Entrar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMostrarCadastro(true)}>
            <Text style={styles.linkCadastro}>Não tem conta? Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.loginCard}>
          <Text style={styles.loginTituloCadastro}>📝 Novo Cadastro</Text>
          <Text style={styles.loginLabel}>Novo Usuário</Text>
          <TextInput
            style={styles.loginInput}
            placeholder="Escolha um usuário"
            value={novoUsuario}
            onChangeText={setNovoUsuario}
          />
          <Text style={styles.loginLabel}>Nova Senha</Text>
          <TextInput
            style={styles.loginInput}
            placeholder="Escolha uma senha"
            secureTextEntry
            value={novaSenha}
            onChangeText={setNovaSenha}
          />
          <TouchableOpacity style={styles.loginBotao} onPress={cadastrarUsuario}>
            <Text style={styles.loginBotaoTexto}>Cadastrar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMostrarCadastro(false)}>
            <Text style={styles.linkCadastro}>Voltar para o login</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

// ========== BOTÃO DE LOGOUT ==========
function BotaoLogout({ onLogout }) {
  return (
    <TouchableOpacity style={styles.botaoLogout} onPress={onLogout}>
      <Text style={styles.botaoLogoutTexto}>🚪 Sair</Text>
    </TouchableOpacity>
  );
}

// ========== APP PRINCIPAL ==========
function AppPostos({ onLogout }) {
  const [selected, setSelected] = useState(null);
  const [filtro, setFiltro] = useState("nenhum");
  const [menuOpen, setMenuOpen] = useState(false);

  const postos = [
    { id: "1", nome: "Shell Botafogo", endereco: "Rua Voluntários da Pátria - RJ", horario: "06:00 - 22:00", precoGasolina: 6.79, servicos: ["Conveniência", "lava rápido"], notas: 2.4 },
    { id: "2", nome: "Ipiranga Barra da Tijuca", endereco: "Av. das Américas - RJ", horario: "24h", precoGasolina: 6.59, servicos: ["Conveniência", "calibragem"], notas: 2.8 },
    { id: "3", nome: "Petrobras Centro RJ", endereco: "Av. Presidente Vargas - RJ", horario: "05:00 - 23:00", precoGasolina: 6.69, servicos: ["Conveniência", "óleo"], notas: 3.0 },
    { id: "4", nome: "ALE Méier", endereco: "Méier - RJ", horario: "06:00 - 22:00", precoGasolina: 6.39, servicos: ["lava rápido"], notas: 3.5 },
    { id: "5", nome: "Shell Copacabana", endereco: "Av. Atlântica - RJ", horario: "24h", precoGasolina: 6.89, servicos: ["Conveniência", "calibragem"], notas: 3.9 },
    { id: "6", nome: "Ipiranga Tijuca", endereco: "Tijuca - RJ", horario: "06:00 - 22:00", precoGasolina: 6.49, servicos: ["Conveniência"], notas: 4.1 },
    { id: "7", nome: "Bandeira Branca Campo Grande", endereco: "Campo Grande - RJ", horario: "06:00 - 21:00", precoGasolina: 6.19, servicos: ["básico"], notas: 4.4 },
    { id: "8", nome: "Shell Recreio", endereco: "Recreio - RJ", horario: "24h", precoGasolina: 6.74, servicos: ["lava rápido", "Conveniência"], notas: 4.6 },
    { id: "9", nome: "Petrobras Maracanã", endereco: "Maracanã - RJ", horario: "05:00 - 23:00", precoGasolina: 6.59, servicos: ["Conveniência"], notas: 4.8 },
    { id: "10", nome: "Ipiranga Lapa", endereco: "Lapa - RJ", horario: "06:00 - 22:00", precoGasolina: 6.69, servicos: ["Conveniência", "óleo"], notas: 4.9 },
  ];

  function mediaNota(n) { return n.toFixed(1); }

  function gerarComentarios(nota) {
    const bons = ["Atendimento excelente", "Combustível de qualidade", "Muito organizado", "Funcionários educados", "Preço justo", "Experiência muito boa"];
    const ruins = ["Demora no atendimento", "Preço alto", "Fila grande", "Estrutura simples", "Atendimento mediano", "Pouca organização"];
    let comentarios = [];
    for (let i = 0; i < 6; i++) {
      if (nota >= 4.4) comentarios.push(bons[i]);
      else if (nota >= 3.9) comentarios.push(i % 2 === 0 ? bons[i] : ruins[i]);
      else comentarios.push(ruins[i]);
    }
    return comentarios;
  }

  // 🔵 DETALHE
  if (selected) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setSelected(null)} style={styles.back}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detalhes</Text>
          <BotaoLogout onLogout={onLogout} />
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.nome}>{selected.nome}</Text>
          <Text style={styles.sub}>📍 {selected.endereco}</Text>
          <Text style={styles.sub}>🕒 {selected.horario}</Text>
          <Text style={styles.preco}>⛽ R$ {selected.precoGasolina.toFixed(2)}</Text>
          <Text style={styles.nota}>⭐ Nota: {mediaNota(selected.notas)}</Text>
        </View>

        <Text style={styles.tituloSec}>🛠 Serviços</Text>
        <View style={styles.tagsContainer}>
          {selected.servicos.map((s, i) => (
            <View key={i} style={styles.tag}>
              <Text style={styles.tagText}>{s}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.tituloSec}>💬 Comentários</Text>
        {gerarComentarios(selected.notas).map((c, i) => (
          <View key={i} style={styles.commentBox}>
            <Text style={styles.comentario}>{c}</Text>
          </View>
        ))}
      </View>
    );
  }

  // 🔵 LISTA
  let postosFiltrados = [...postos];
  if (filtro === "preco") postosFiltrados.sort((a, b) => a.precoGasolina - b.precoGasolina);
  if (filtro === "nota") postosFiltrados.sort((a, b) => b.notas - a.notas);
  if (filtro === "menorNota") postosFiltrados.sort((a, b) => a.notas - b.notas);

  return (
    <View style={styles.container}>
      <View style={styles.headerLista}>
        <Text style={styles.titulo}>🔥 Postos próximos</Text>
        <BotaoLogout onLogout={onLogout} />
      </View>

      <View style={styles.filterContainer}>
        <TouchableOpacity style={styles.filterButton} onPress={() => setMenuOpen(!menuOpen)}>
          <Text style={styles.filterText}>⚙️ Organizar</Text>
        </TouchableOpacity>

        {menuOpen && (
          <View style={styles.dropdown}>
            <TouchableOpacity style={styles.option} onPress={() => { setFiltro("preco"); setMenuOpen(false); }}>
              <Text style={styles.optionText}>💰 Menor preço</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.option} onPress={() => { setFiltro("nota"); setMenuOpen(false); }}>
              <Text style={styles.optionText}>⭐ Maior nota</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.option} onPress={() => { setFiltro("menorNota"); setMenuOpen(false); }}>
              <Text style={styles.optionText}>📉 Menor nota</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <FlatList
        data={postosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => setSelected(item)}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>⛽ R$ {item.precoGasolina.toFixed(2)}</Text>
            <Text style={styles.nota}>⭐ {mediaNota(item.notas)}</Text>
            <Text style={styles.servicos}>🛠 {item.servicos.join(", ")}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

// ========== COMPONENTE PRINCIPAL ==========
export default function App() {
  const [logado, setLogado] = useState(false);

  function handleLogin() {
    setLogado(true);
  }

  function handleLogout() {
    setLogado(false);
  }

  if (!logado) {
    return <TelaLogin onLogin={handleLogin} />;
  }

  return <AppPostos onLogout={handleLogout} />;
}

// ========== ESTILOS (ORGANIZADO IGUAL O SEU) ==========
const styles = StyleSheet.create({

  // 🔥 CONTAINER PRINCIPAL
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    paddingTop: 50,
    paddingHorizontal: 18,
  },

  // 🔥 CONTAINER DO BOTÃO ORGANIZAR
  filterContainer: {
    width: "100%",
    alignItems: "flex-end",
    marginBottom: 22,
    position: "relative",
    zIndex: 9999,
  },

  // 🔥 BOTÃO "ORGANIZAR"
  filterButton: {
    backgroundColor: "#111",
    paddingVertical: 13,
    paddingHorizontal: 20,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#000",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 5,
  },

  // 🔥 TEXTO DO BOTÃO
  filterText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },

  // 🔥 MENU DROPDOWN
  dropdown: {
    position: "absolute",
    top: 58,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 8,
    width: 190,
    borderWidth: 2,
    borderColor: "#dcdcdc",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 7,
    elevation: 6,
    zIndex: 9999,
  },

  // 🔥 OPÇÕES DO DROPDOWN
  option: {
    paddingVertical: 15,
    paddingHorizontal: 16,
  },

  // 🔥 TEXTO DAS OPÇÕES
  optionText: {
    fontSize: 15,
    color: "#222",
    fontWeight: "500",
  },

  // 🔥 TÍTULO PRINCIPAL
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111",
  },

  // 🔥 TÍTULOS DAS SEÇÕES
  tituloSec: {
    marginTop: 24,
    marginBottom: 12,
    fontSize: 18,
    fontWeight: "bold",
    color: "#111",
  },

  // 🔥 CARD DOS POSTOS
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: "#dddddd",
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 7,
    elevation: 5,
  },

  // 🔥 CARD DE DETALHES
  detailCard: {
    backgroundColor: "#fff",
    padding: 22,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "rgb(255, 255, 255)",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  // 🔥 NOME DO POSTO
  nome: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111",
  },

  // 🔥 TEXTO DO PREÇO
  preco: {
    fontSize: 17,
    marginTop: 8,
    color: "#27ae60",
    fontWeight: "bold",
  },

  // 🔥 TEXTO DA NOTA
  nota: {
    marginTop: 6,
    color: "#f39c12",
    fontWeight: "bold",
    fontSize: 15,
  },

  // 🔥 TEXTO DOS SERVIÇOS
  servicos: {
    marginTop: 8,
    color: "#555",
    lineHeight: 20,
  },

  // 🔥 INFORMAÇÕES SECUNDÁRIAS
  sub: {
    marginTop: 6,
    color: "#666",
    fontSize: 15,
  },

  // 🔥 TEXTO DOS COMENTÁRIOS
  comentario: {
    color: "#444",
    fontSize: 15,
    lineHeight: 22,
  },

  // 🔥 CAIXA DOS COMENTÁRIOS
  commentBox: {
    backgroundColor: "#ebe5e5",
    padding: 15,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#040404",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 3,
  },

  // 🔥 HEADER DA TELA DE DETALHES
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  // 🔥 HEADER DA LISTA (com logout)
  headerLista: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  // 🔥 TEXTO "DETALHES"
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    flex: 1,
    color: "#111",
  },

  // 🔥 BOTÃO VOLTAR
  back: {
    backgroundColor: "#fff",
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#dcdcdc",
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 5,
    elevation: 4,
  },

  // 🔥 SETA DO BOTÃO VOLTAR
  backText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111",
  },

  // 🔥 CONTAINER DAS TAGS DE SERVIÇOS
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  // 🔥 TAG INDIVIDUAL
  tag: {
    backgroundColor: "#ffe9cc",
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: "#ffd08a",
  },

  // 🔥 TEXTO DA TAG
  tagText: {
    color: "#d35400",
    fontWeight: "600",
  },

  // 🔥 BOTÃO DE LOGOUT
  botaoLogout: {
    backgroundColor: "#e74c3c",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 10,
  },

  // 🔥 TEXTO DO BOTÃO DE LOGOUT
  botaoLogoutTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },

  // 🔥 TELA DE LOGIN - CONTAINER
  loginContainer: {
    flex: 1,
    backgroundColor: "#1a1a2e",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  // 🔥 TELA DE LOGIN - TÍTULO
  loginTitulo: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },

  // 🔥 TELA DE LOGIN - SUBTÍTULO
  loginSubtitulo: {
    fontSize: 16,
    color: "#ccc",
    marginBottom: 40,
  },

  // 🔥 TELA DE LOGIN - CARD
  loginCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    width: "100%",
    maxWidth: 350,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  // 🔥 TELA DE LOGIN - TÍTULO DO CADASTRO
  loginTituloCadastro: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#111",
  },

  // 🔥 TELA DE LOGIN - LABEL
  loginLabel: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },

  // 🔥 TELA DE LOGIN - INPUT
  loginInput: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: "#fff",
  },

  // 🔥 TELA DE LOGIN - BOTÃO
  loginBotao: {
    backgroundColor: "#2ecc71",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  // 🔥 TELA DE LOGIN - TEXTO DO BOTÃO
  loginBotaoTexto: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  // 🔥 TELA DE LOGIN - LINK CADASTRO
  linkCadastro: {
    marginTop: 15,
    textAlign: "center",
    color: "#3498db",
    fontSize: 14,
  },
});