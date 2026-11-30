export function contaPalavras(texto){

    const paragrafros = extraiParagrafos(texto)
    const contagem = paragrafros.flatMap((paragrafo) => {
        if (!paragrafo) return []
        return verificaPalavrasDuplicadas(paragrafo)
    })
    
    return contagem
}

function extraiParagrafos(texto) {
    return texto.toLowerCase().split('\n');
}
 

function limpaPalavras(palavra) {
    return palavra.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, '');
}

function verificaPalavrasDuplicadas(texto) {
    const listaPalavras = texto.split(' ');
    const resultado = {};

    listaPalavras.forEach(palavra => {

        if (palavra.length >= 3) {
            const palavraLimpa = limpaPalavras(palavra)
            if (resultado[palavraLimpa] === undefined) {
                resultado[palavraLimpa] = 1;
            } else {
                resultado[palavraLimpa] = resultado[palavraLimpa] + 1;
            }
        }

    })

    return resultado;
}