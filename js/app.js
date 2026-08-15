const mensagem = document.getElementById("mensagem");
const botao = document.getElementById("cadastrar")

botao.addEventListener("click", (e)=>{
    e.preventDefault();
    mensagem.innerText = "Cadastro realizado com sucesso!";

})