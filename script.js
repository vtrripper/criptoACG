console.log("vtnine Real-Time Crypto Tracker Inicializado!");

const btcElement = document.querySelector("#btc-price");
const ethElement = document.querySelector("#eth-price");
const solElement = document.querySelector("#sol-price");

// Função auxiliar para formatar os números como moeda
const formatCurrency = (value, locale, currency) => {
  return parseFloat(value).toLocaleString(locale, { style: 'currency', currency });
};

async function fetchCryptoPrices() {
  try {
    // Fazemos todas as requisições em paralelo direto da Binance (Sem Cache!)
    const urls = [
      'https://api.binance.com/api/v3/ticker/price?symbol=BTCBRL',
      'https://api.binance.com/api/v3/ticker/price?symbol=BTCUSDT',
      'https://api.binance.com/api/v3/ticker/price?symbol=ETHBRL',
      'https://api.binance.com/api/v3/ticker/price?symbol=ETHUSDT',
      'https://api.binance.com/api/v3/ticker/price?symbol=SOLBRL',
      'https://api.binance.com/api/v3/ticker/price?symbol=SOLUSDT'
    ];

    // Executa as 6 buscas ao mesmo tempo
    const responses = await Promise.all(urls.map(url => fetch(url)));
    const data = await Promise.all(responses.map(res => res.json()));

    // Mapeia os resultados na ordem exata do array de URLs
    const btcBRL = formatCurrency(data[0].price, 'pt-BR', 'BRL');
    const btcUSD = formatCurrency(data[1].price, 'en-US', 'USD');
    
    const ethBRL = formatCurrency(data[2].price, 'pt-BR', 'BRL');
    const ethUSD = formatCurrency(data[3].price, 'en-US', 'USD');
    
    const solBRL = formatCurrency(data[4].price, 'pt-BR', 'BRL');
    const solUSD = formatCurrency(data[5].price, 'en-US', 'USD');

    // Injeta os valores atualizados na tela
    btcElement.innerText = `${btcBRL} | ${btcUSD}`;
    ethElement.innerText = `${ethBRL} | ${ethUSD}`;
    solElement.innerText = `${solBRL} | ${solUSD}`;

  } catch (error) {
    console.error('Erro ao atualizar os preços em tempo real:', error);
  }
}

// Executa imediatamente ao abrir a página
fetchCryptoPrices();

// Agora sim, atualizando ao vivo a cada 2 segundos!
setInterval(fetchCryptoPrices, 2000);