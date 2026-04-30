import React, { useState } from "react";

export default function App() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (!email || !senha) {
      setErro("Preencha todos os campos!");
      return;
    }

    // Simulação de login
    if (email === "admin@fatec.com" && senha === "123456") {
      alert("Login realizado com sucesso!");
      setErro("");
    } else {
      setErro("Email ou senha incorretos");
    }
  }

  return (
    <div style={styles.container}>
      {/* TOPO */}
      <div style={styles.topbar}>
        <h3>SGE - FATEC</h3>

        <div>
          <button style={styles.btnOutline}>Cadastrar</button>
          <button style={styles.btnSolid}>Login</button>
        </div>
      </div>

      {/* CONTEÚDO */}
      <div style={styles.content}>
        <h1 style={styles.titulo}>FATEC</h1>
        <p style={styles.subtitulo}>Programa de Estágio</p>

        {/* CARD */}
        <div style={styles.card}>
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            {/* EMAIL */}
            <input
              type="email"
              placeholder="Digite seu email"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {/* SENHA */}
            <div style={{ position: "relative" }}>
              <input
                type={mostrarSenha ? "text" : "password"}
                placeholder="Digite sua senha"
                style={styles.input}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />

              <span
                onClick={() => setMostrarSenha(!mostrarSenha)}
                style={styles.olho}
              >
                👁
              </span>
            </div>

            {/* ERRO */}
            {erro && <p style={styles.erro}>{erro}</p>}

            {/* LINK */}
            <p style={styles.link}>Esqueceu sua senha?</p>

            {/* BOTÕES */}
            <button type="submit" style={styles.btnLogin}>
              Entrar
            </button>

            <button type="button" style={styles.btnCancel}>
              Cancelar
            </button>
          </form>

          {/* CADASTRO */}
          <p style={styles.texto}>
            Não tem conta? <span style={styles.link}>Criar conta</span>
          </p>
        </div>
      </div>
    </div>
  );
}

/* 🎨 ESTILO */
const styles = {
  container: {
    height: "100vh",
    fontFamily: "Arial",
    background: "linear-gradient(135deg, #f5f5f5, #eaeaea)"
  },

  topbar: {
    background: "#c40000",
    color: "white",
    padding: "15px 30px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  btnOutline: {
    background: "transparent",
    border: "1px solid white",
    color: "white",
    padding: "8px 12px",
    marginRight: "10px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  btnSolid: {
    background: "white",
    color: "#c40000",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  content: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "50px"
  },

  titulo: {
    fontSize: "40px",
    margin: 0
  },

  subtitulo: {
    color: "#c40000",
    fontWeight: "bold"
  },

  card: {
    marginTop: "20px",
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    width: "320px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
    textAlign: "center"
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none"
  },

  olho: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer"
  },

  erro: {
    color: "red",
    fontSize: "14px",
    margin: "5px 0"
  },

  link: {
    color: "#c40000",
    fontSize: "14px",
    cursor: "pointer"
  },

  btnLogin: {
    width: "100%",
    padding: "12px",
    background: "#c40000",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginTop: "10px",
    cursor: "pointer"
  },

  btnCancel: {
    width: "100%",
    padding: "12px",
    background: "transparent",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginTop: "10px",
    cursor: "pointer"
  },

  texto: {
    marginTop: "15px",
    fontSize: "14px"
  }
};