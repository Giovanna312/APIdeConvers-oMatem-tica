# APIdeConversãoMatemática
Durante o desenvolvimento deste projeto, utilizei o framework NestJS para estruturar a API. Inicialmente, instalei a CLI globalmente com npx npm i -g @nestjs/cli e criei o projeto com npx nest new backend.

Para organizar melhor o código, gerei um service responsável pelos cálculos com npx nest g s conversor, onde centralizei toda a lógica de conversão. Em seguida, criei controllers separados para cada categoria de unidade, utilizando os comandos npx nest generate controller comprimento, area, massa, temperatura e velocidade, garantindo a modularização da aplicação.

As fórmulas de conversão utilizadas foram pesquisadas em fontes confiáveis na internet, servindo como base para a implementação dos cálculos dentro da aplicação.