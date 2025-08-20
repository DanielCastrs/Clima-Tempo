## 🌤️ Projeto: Clima Atual por Cidade com JavaScript + Fetch API

Este projeto permite buscar **informações climáticas atuais** com base no **nome de uma cidade**, utilizando JavaScript puro e a [API gratuita da Open-Meteo](https://open-meteo.com/).

---

### 📦 Funcionalidades

* ✅ Entrada: nome da cidade
* ✅ Busca de latitude e longitude via API de Geocodificação da Open-Meteo
* ✅ Consulta do clima atual (temperatura, descrição do tempo)
* ✅ Retorno em **formato JSON**
* ✅ Tratamento de erros para:

  * Cidade não encontrada
  * Falhas de rede
  * Problemas na API

---

### 💻 Tecnologias Utilizadas

* JavaScript (ES6+)
* [Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API)
* Open-Meteo APIs (gratuitas e sem necessidade de autenticação)

---

### 🚀 Como Usar

1. **Clone o repositório:**

```bash
git clone https://github.com/seu-usuario/clima-js-open-meteo.git
cd clima-js-open-meteo
```

2. **Abra o arquivo principal (HTML ou JS) em um navegador moderno.**

3. **Ou teste diretamente no console do navegador:**

```javascript
buscarClimaAtual("São Paulo");
```

---

### 📄 Exemplo de Saída JSON

```json
{
  "cidade": "São Paulo, Brasil",
  "temperatura_celsius": 27.3,
  "descricao_clima": "Parcialmente nublado"
}
```

---

### ⚠️ Tratamento de Erros

Caso o nome da cidade seja inválido ou ocorra algum problema com a API, será retornado:

```json
{
  "erro": "Cidade não encontrada."
}
```

---

### 🧠 Para Desenvolvedores Iniciantes

Este projeto é ideal para quem está aprendendo:

* A trabalhar com APIs públicas;
* A lidar com `fetch` e `async/await`;
* A manipular JSON no JavaScript;
* A fazer tratamento básico de erros.

---

### 📚 Créditos

* API de geocodificação e clima por [Open-Meteo](https://open-meteo.com/)
* Desenvolvido com 💙 por \[Seu Nome Aqui]

---

### 📜 Licença

Este projeto está licenciado sob a [MIT License](LICENSE).
