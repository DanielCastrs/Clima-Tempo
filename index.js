// Função que busca o clima atual com base no nome da cidade
async function buscarClimaAtual(cidade) {
  try {
    if (!cidade || typeof cidade !== "string" || cidade.trim() === "") {
      throw new Error("Nome da cidade inválido.");
    }

    // URL para buscar latitude e longitude com a API de geocodificação
    const urlGeocodificacao = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`;

    const respostaGeo = await fetch(urlGeocodificacao);
    if (!respostaGeo.ok) {
      throw new Error("Erro ao acessar a API de geocodificação.");
    }

    const dadosGeo = await respostaGeo.json();

    if (!dadosGeo.results || dadosGeo.results.length === 0) {
      throw new Error("Cidade não encontrada.");
    }

    const local = dadosGeo.results[0];
    const latitude = local.latitude;
    const longitude = local.longitude;
    const nomeCompleto = `${local.name}, ${local.country}`;

    // URL para buscar o clima atual
    const urlClima = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    const respostaClima = await fetch(urlClima);
    if (!respostaClima.ok) {
      throw new Error("Erro ao acessar a API de clima.");
    }

    const dadosClima = await respostaClima.json();

    if (!dadosClima.current_weather) {
      throw new Error("Dados de clima não disponíveis.");
    }

    const clima = dadosClima.current_weather;

    // Tradução dos códigos de clima
    const descricoesClima = {
      0: "Céu limpo",
      1: "Principalmente claro",
      2: "Parcialmente nublado",
      3: "Encoberto",
      45: "Névoa",
      48: "Névoa congelante",
      51: "Garoa leve",
      53: "Garoa moderada",
      55: "Garoa intensa",
      61: "Chuva leve",
      63: "Chuva moderada",
      65: "Chuva forte",
      71: "Neve leve",
      73: "Neve moderada",
      75: "Neve intensa",
      80: "Pancadas leves",
      81: "Pancadas moderadas",
      82: "Pancadas fortes",
      95: "Trovoadas",
      96: "Trovoadas com granizo leve",
      99: "Trovoadas com granizo forte"
    };

    const descricao = descricoesClima[clima.weathercode] || "Descrição indisponível";

    // Criar objeto de retorno
    const resultado = {
      cidade: nomeCompleto,
      temperatura_celsius: clima.temperature,
      descricao_clima: descricao
    };

    // Exibir o resultado no console como JSON formatado
    console.log(JSON.stringify(resultado, null, 2));
    return resultado;

  } catch (erro) {
    const erroResultado = { erro: erro.message };
    console.log(JSON.stringify(erroResultado, null, 2));
    return erroResultado;
  }
}
