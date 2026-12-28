# BINGO POWER — primeiro MVP

Execute `node server.mjs` nesta pasta e abra http://localhost:5173. Não exige instalação de dependências. O navegador precisa carregar o jogo uma vez por localhost/HTTPS para guardar a interface offline. Não abrir index.html diretamente pelo protocolo file. BINGO POWER é o nome deste projeto; a pasta atual continua `Bingo` para preservar os arquivos e os dados já criados.

Inclui index com MENU e SAIR, sorteador de 30/75/80/90/100 bolas sem repetição, painel de números, últimos sorteados, configurações, histórico e retomada local. SAIR salva e orienta fechar a aba: navegadores não permitem fechar abas que o próprio aplicativo não abriu.

Visual adaptado dos componentes Android da SINUCA: HubButtonFace.kt, HubButtonPalette.kt e ReferenceAppMenu.kt. Paleta, gradiente de três pontos, borda interna e cantos seguem esses componentes. Não copia a marca ou a arte de sinuca; o logotipo do Bingo ainda será fornecido. A equivalência visual exata depende da revisão no aparelho.

Offline: o aplicativo faz os sorteios e apresenta o painel para o organizador; os participantes usam cartelas físicas de papel. O painel BINGO não é uma cartela de participante.

Wi-Fi planejado: os participantes se conectam e cada um recebe uma cartela digital aleatória gerada pelo aplicativo, de acordo com o tipo de bingo escolhido. O guia internacional fornecido está preservado em docs/; formatos e condições constam em docs/MODALIDADES.md. Critérios de vitória específicos de cada partida e detalhes do multiplayer ainda precisam de definição.

Pendentes: cartelas digitais do Wi-Fi e validação de vitória, Wi-Fi e internet reais, integração nativa Android, APK DEV e logotipo. O submenu de rede é apenas apresentação e informa indisponibilidade. Bingo e SINUCA são projetos independentes; não compartilham servidores, contas ou identificadores. Nenhum documento legal ou publicação no GitHub foi criado nesta etapa.

Regras consultadas: https://cambridgegamingassociation.ca/wp-content/uploads/2015/01/CGA-BingoGames.pdf — bingo 75, faixas B 1–15 / I 16–30 / N 31–45 / G 46–60 / O 61–75; o padrão vencedor é definido antes da rodada. Modo 100 segue especificamente as imagens fornecidas: cinco faixas de vinte números.

Contato para documentos futuros: varejobrasil.br@gmail.com.

## País e idioma

Fluxo da SINUCA adaptado ao navegador: confirmação na primeira abertura, país e idioma independentes, sugestão pelo locale do aparelho, 249 países com busca sem acentos, bandeiras e os mesmos 15 idiomas do catálogo original. Pode reabrir em MENU > PAÍS / IDIOMA. Não exige conta ou perfil. Preferências usam uma chave própria, sem modificar partidas ou histórico. Falha de armazenamento impede confirmar e mostra o aviso original.

`region-data.json` foi extraído dos originais PoolLocaleCatalog.kt, PoolWelcomeText.kt e dos pacotes de idioma locais da SINUCA. Os textos de boas-vindas são originais. Comandos compartilhados usam traduções originais disponíveis; textos específicos do Bingo ainda precisam de tradução completa. O logotipo provisório permanece BINGO POWER até o usuário enviar o logotipo definitivo. Bandeiras e nomes de países usam recursos do navegador/sistema e podem ter diferenças visuais em relação ao Android. O botão SAIR na primeira abertura mantém a interface bloqueada até continuar, pois o navegador não pode encerrar uma aba aberta pelo usuário.
