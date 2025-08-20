import { produtos } from "./objetos.js";
console.table(produtos);

// retornar um array apenas com os nomes dos produtos
// usaremos o Map() para fazer a busca e a geração do novo array
// ELE NÃO ALTERA O ARRAY ORIGINAL

const nomesProdutos = produtos.map(produto => produto.nome);
console.table(nomesProdutos);

const categoriaProdutos = produtos.map(produto => produto.categoria);
console.table(categoriaProdutos);

// Criando um novo array com o nome e a categoria
// Estou usando map, pois ele percorre todo o array e retorna TODOS VALORES ENCONTRADOS
// MAP SEMPRE RETORNA UM ARRAY COM O MESMO TAMANHO DO ORIGINAL

const nomeCategoria = produtos.map(({id}) => ({id}))
console.table(nomeCategoria);


// filter() = retorno de um novo array conforme a condição 
// que foi definida. ele mantem o array orignial intacto
// Buscar todos os produtos com categoria: Celular

const celulares = 
    produtos.filter(produto => produto.categoria === 'Celular')
console.table(celulares)

// Produtos com preço entre 1000 e 5000
const faixaPreco = 
    produtos.filter(produto => produto.preco >= 1000 && produto.preco <= 5000)
console.table(faixaPreco)

// Produtos com estoque maior que 9 unidades
const qntEstoque = 
    produtos.filter(produto => produto.estoque >= 9 && produto.preco >= 3000)
console.table(qntEstoque)

// Find() Retorna apenas o primeiro elemento encontrado
// verificar se existe Iphone nos objetos
const BuscarIphone = 
    produtos.find(produto => produto.nome.toLowerCase().includes('iphone'.toLowerCase()));
console.table(BuscarIphone)

// startWith() - Verifica se um string começa com os caracteres desejados
const stringIniciaComFO = 
    produtos.filter(produto => produto.categoria.toLowerCase().startsWith('t'.toLowerCase()))
console.table(stringIniciaComFO)

// endWith() - verifica se uma string termina com os caracteres desejados
const stringFinalcomO =
    produtos.filter(produto => produto.nome.toLocaleLowerCase().endsWith('o'.toLocaleLowerCase()));
console.table(stringFinalcomO)

// includes() - buscar uma string em qq parte do objeto
const buscaText = "pol";
const produtosEncontrados = 
    produtos.filter(produto => produto.nome.toLowerCase().includes(buscaText.toLowerCase()))
console.table(produtosEncontrados)


// criando uma função - dessa forma conseguimos buscar qualquer produto

function buscarProdutos (produtosBuscar){
    return produtos.filter(produto => produto.nome.toLowerCase().includes(produtosBuscar.toLowerCase()))
}

// função precisa ser chamada para buscar
console.table(buscarProdutos('sm'));