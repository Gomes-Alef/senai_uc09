//efeito do botão voltar ao Topo
function topo() {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
    });
}

//Validação de Login
function login() {
    var logado = 0;
    var usuario = document.getElementsByName('usuario')[0].value;
    usuario = usuario.toLowerCase();
    var senha = document.getElementById('senha').value;
    senha = senha.toLowerCase();

    if (usuario == "admin" && senha == "123456") {
        window.location = "index.html";
        logado = 1;
    }

    if (logado == 0) {
        alert("Acesso Negado. Dados incorretos");
    }
}

//Ativar alert no botão cadastrar
function cadastro() {
    alert("Cadastrado com sucesso!");
    window.location.href = "index.html";
}

//Galeria - exibe a imagem clicada dentro do modal
document.addEventListener('DOMContentLoaded', function () {
    var imagensGaleria = document.querySelectorAll('.galeria-img');
    var imagemModal = document.getElementById('imagemModal');
    var legendaModal = document.getElementById('legendaModal');

    imagensGaleria.forEach(function (imagem) {
        imagem.addEventListener('click', function () {
            imagemModal.src = this.getAttribute('data-img');
            imagemModal.alt = this.getAttribute('data-legenda');
            legendaModal.textContent = this.getAttribute('data-legenda');
        });
    });

    //Novidades - favoritar produto
    var botoesFavoritar = document.querySelectorAll('.btn-favorito');

    botoesFavoritar.forEach(function (botao) {
        botao.addEventListener('click', function () {
            this.classList.toggle('favorito-ativo');
            this.innerHTML = this.classList.contains('favorito-ativo') ? '♥ Favoritado' : '♡ Favoritar';
        });
    });
});
