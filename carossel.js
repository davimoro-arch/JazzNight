//Código JavaScript para demonstração de passagem automática
//captura o conteúdo do elemento/tag img que exibe a imagem em destaque 
let imagemNaTela = document.getElementById("imagemdestaque");
//variável de controle da imagem que esta sendo exibida
let fotoAtual = 1;

// Função para passagem automatica das fotos sem clique
function passarFoto() {
    
    if (fotoAtual == 1) {
        
        imagemNaTela.style.backgroundImage = "url('carrosel 1.svg')";
        fotoAtual = 2;
        
    } else if (fotoAtual == 2) {
        
        imagemNaTela.style.backgroundImage = "url('carosel2.svg')";
        fotoAtual = 3;
        
    } else if (fotoAtual == 3) {
        imagemNaTela.style.backgroundImage = "url('download\ \(38\).jpg')";
        fotoAtual = 1;
    }
}

// Cronometro para alterar a foto a cada 2 segundos
//
setInterval(passarFoto, 2000);