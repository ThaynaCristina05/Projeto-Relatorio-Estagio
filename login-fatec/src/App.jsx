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
  
    // Login livre (qualquer email/senha)
    alert(`Bem-vindo, ${email}!`);
    setErro("");
  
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
        <h1 style={styles.conecte}>
          CONECTE<span style={{ color: "#ff4d4d" }}>-SE</span>
        </h1>
        <p style={styles.subConecte}>
          Acesse o sistema de estágio da FATEC
        </p>

        {/* CARD */}
        <div style={styles.card}>
          <h2>Login</h2>

          <form onSubmit={handleLogin}>
            {/* EMAIL */}
            <input
              type="email"
              placeholder="Digite seu email"
              style={{
                ...styles.input,
                border: email ? "1px solid #c40000" : "1px solid #ccc",
                boxShadow: email ? "0 0 8px rgba(196,0,0,0.4)" : "0 2px 6px rgba(0,0,0,0.1)"
  }}
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>

            {/* SENHA */}
            <div style={{ position: "relative" }}>
            <input
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite sua senha"
              style={{
                ...styles.input,
                border: email ? "1px solid #c40000" : "1px solid #ccc",
                boxShadow: email ? "0 0 8px rgba(196,0,0,0.4)" : "0 2px 6px rgba(0,0,0,0.1)"
  }}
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
    background: "linear-gradient(135deg, #c40000, #8b0000, #1a1a1a)",
    display: "flex",
    flexDirection: "column"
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
    justifyContent: "center",
    flex: 1
  },

  card: {
    marginTop: "20px",
    background: "rgba(255, 255, 255, 0.95)",
    padding: "30px",
    borderRadius: "16px",
    width: "340px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    textAlign: "center",
    color: "#333",
    backdropFilter: "blur(10px)"
  },

  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
    backgroundColor: "#ffffff",
    color: "#222",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "0.3s",
   
  },

  olho: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    cursor: "pointer",
    zIndex: 2 // 👈 evita bloquear input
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
    background: "linear-gradient(90deg, #c40000, #ff4d4d)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    marginTop: "10px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  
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
  },

  conecte: {
    fontSize: "44px",
    fontWeight: "bold",
    color: "#ffffff",
    letterSpacing: "3px",
    textShadow: "0 5px 15px rgba(0,0,0,0.5)",
    marginBottom: "5px"
  },

  subConecte: {
    color: "#eeeeee",
    fontSize: "16px",
    marginBottom: "25px"
  }
};