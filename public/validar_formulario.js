document.addEventListener("DOMContentLoaded", function () {
  const forms = document.getElementsByTagName("form");
  if (forms.length === 0) return;
  const form = forms[0];

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const titulo = document.title;
    const isCadastro = titulo.indexOf("Cadastro") !== -1;
    const isLogin = titulo.indexOf("Login") !== -1;
    const isContato = titulo.indexOf("Contato") !== -1;

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const senha = document.getElementById("senha");
    const selects = document.getElementsByTagName("select");
    const tipo = selects.length > 0 ? selects[0] : null;
    const mensagem = document.getElementById("mensagem");

    limparErros([nome, email, senha, tipo, mensagem]);

    let valido = true;

    if (nome && nome.value.trim() === "" && !isLogin && !isContato) {
      mostrarErro(nome, "Informe seu nome.");
      valido = false;
    }

    if (email) {
      const valorEmail = email.value.trim();
      if (valorEmail === "") {
        mostrarErro(email, "Informe o e-mail.");
        valido = false;
      } else if (
        valorEmail.indexOf("@") < 1 ||
        valorEmail.indexOf(".") < valorEmail.indexOf("@") + 2 ||
        valorEmail.endsWith(".")
      ) {
        mostrarErro(email, "Informe um e-mail válido.");
        valido = false;
      }
    }

    if ((isCadastro || isLogin) && senha) {
      const valorSenha = senha.value.trim();
      if (valorSenha === "") {
        mostrarErro(senha, "Informe a senha.");
        valido = false;
      } else if (valorSenha.length < 4) {
        mostrarErro(senha, "A senha deve ter pelo menos 4 caracteres.");
        valido = false;
      }
    }

    if (isCadastro && tipo && tipo.value.trim() === "") {
      mostrarErro(tipo, "Selecione o tipo de usuário.");
      valido = false;
    }

    if (isContato && mensagem && mensagem.value.trim() === "") {
      mostrarErro(mensagem, "Digite sua mensagem.");
      valido = false;
    }

    if (valido) {
      if (isCadastro) {

        const usuario = {
          nome: nome ? nome.value.trim() : "",
          email: email ? email.value.trim() : "",
          senha: senha ? senha.value.trim() : "",
          tipo: tipo ? tipo.value : ""
        };

        localStorage.setItem("usuarioCadastrado", JSON.stringify(usuario));

        alert(" Cadastro efetuado com sucesso!");
        form.reset();

        setTimeout(function () {
          if (usuario.tipo === "doador") {
            window.location.href = "dashboard_doador.html";
          } else if (usuario.tipo === "instituicao") {
            window.location.href = "dashboard_instituicao.html";
          } else {
            window.location.href = "index.html";
          }
        }, 200);

      } else if (isLogin) {
        const usuarioSalvo = localStorage.getItem("usuarioCadastrado");

        if (usuarioSalvo) {
          const usuario = JSON.parse(usuarioSalvo);

          if (
            email.value.trim() === usuario.email &&
            senha.value.trim() === usuario.senha
          ) {
            alert(" Login efetuado com sucesso!");
            form.reset();

            setTimeout(function () {
              if (usuario.tipo === "doador") {
                window.location.href = "dashboard_doador.html";
              } else if (usuario.tipo === "instituicao") {
                window.location.href = "dashboard_instituicao.html";
              } else {
                window.location.href = "index.html";
              }
            }, 200);
          } else {
            alert(" E-mail ou senha incorretos!");
          }
        } else {
          alert(" Nenhum usuário cadastrado ainda!");
        }

      } else if (isContato) {
        alert(" Mensagem enviada com sucesso!");
        form.reset();

        setTimeout(function () {
          window.location.href = "obrigado.html";
        }, 200);
      }
    }
  });

  function mostrarErro(campo, mensagem) {
    if (!campo) return;
    if (campo.className.indexOf("is-invalid") === -1) {
      campo.className += " is-invalid";
    }

    const feedbacks = campo.parentNode.getElementsByClassName("invalid-feedback");
    let feedback;
    if (feedbacks.length > 0) {
      feedback = feedbacks[0];
    } else {
      feedback = document.createElement("div");
      feedback.className = "invalid-feedback";
      campo.parentNode.appendChild(feedback);
    }
    feedback.textContent = mensagem;
  }

  function limparErros(campos) {
    for (let i = 0; i < campos.length; i++) {
      const campo = campos[i];
      if (!campo) continue;

      campo.className = campo.className.replace("is-invalid", "").trim();

      const feedbacks = campo.parentNode.getElementsByClassName("invalid-feedback");
      if (feedbacks.length > 0) {
        campo.parentNode.removeChild(feedbacks[0]);
      }
    }
  }
});
