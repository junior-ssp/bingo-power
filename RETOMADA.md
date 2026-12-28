# Ponto de retomada — BINGO POWER

Registro salvo em 27/12/2026, conforme a data da sessão do usuário.

## Pedido atual

O notebook desliga sozinho. Salvar os arquivos a cada alteração e manter este registro atualizado. Criar checkpoints locais das etapas concluídas.

## Identidade criada nesta etapa

- O projeto do MVP passou a se apresentar como “BINGO POWER”.
- Foram atualizados título da página, tela inicial, manifesto, fluxo de país/idioma, título da partida e mensagem de inicialização do servidor.
- Arquivos e localStorage existentes foram preservados; a pasta física continua `Bingo`.
- Logotipo definitivo ainda depende do envio do usuário.

## Progresso de implementação nesta sessão

- Repositório principal criado: https://github.com/junior-ssp/bingo-power
- Repositório legal criado: https://github.com/junior-ssp/bingo-power-legal
- Termos e privacidade publicados no GitHub Pages.
- Servidor local foi ampliado para ouvir na rede Wi-Fi e possui API de salas, entrada e sorteio.
- Gerador de cartelas digitais e conferência básica de vitória foram iniciados no motor PWA.
- Criação de sala, entrada e sorteio passaram em testes locais na porta 5180.

## Limites externos ainda pendentes

- APK DEV requer SDK Android/Gradle configurados e wrapper PWA ou Android nativo escolhido; o SDK existe no disco, mas não está configurado nas variáveis de ambiente.
- GitHub Pages não executa servidor multiplayer; internet pública exige hospedagem com backend, domínio/URL e custos ou infraestrutura definidos.
- O logotipo definitivo ainda não foi enviado.

## Cópias APK DEV em Downloads

- Os builds DEV são copiados automaticamente para `C:\Users\dougl\Downloads`.
- Arquivo: `BINGO-POWER-DEV.apk`, referente ao aplicativo principal BINGO POWER.
- O script `copy-apks.ps1` copia os APKs existentes.
- `npm run android:build` compila o APK DEV principal e tenta copiar ao final.
- O Gradle Android também executa `copyApksDev` ao finalizar o build DEBUG.

## Decisões confirmadas

- Bingo é um projeto independente. SINUCA é apenas referência visual e de experiência, incluindo o fluxo de PAÍS / IDIOMA. Não alterar o projeto SINUCA.
- Offline: o organizador usa o sorteador e os participantes usam cartelas físicas de papel.
- Wi-Fi: os participantes se conectam e cada um recebe uma cartela digital aleatória conforme o tipo de bingo.
- O usuário enviou Bingo_Power_Guia_Internacional.pdf. Cópia preservada em docs/. Cinco modalidades: 30 (3×3), 75 (5×5 com centro livre), 80 (4×4), 90 (3×9 com 15 números), 100 (guia recomenda 5×5 com 25 números distintos). Ver docs/MODALIDADES.md. Critérios e detalhes do multiplayer ainda precisam de definição. BOTs/moedas no documento são propostas, não substituem o offline com papel pedido diretamente.
- O logotipo também será enviado pelo usuário. Termos, privacidade e publicação no GitHub ficam para depois.

## Implementado e salvo

- index.html e style.css: primeira interface web local com MENU e SAIR, visual baseado nos componentes neon da SINUCA.
- engine.mjs, modes.mjs e app.js: sorteador 30/75/80/90/100 sem repetição, painel de números por modalidade, últimos sorteados, configurações, histórico e retomada em localStorage. Mesma chave de salvamento preserva partidas anteriores.
- region.js e region-data.json: primeira abertura com país e idioma independentes, busca de países, bandeiras, 15 opções de idioma e textos de boas-vindas extraídos da referência; acesso pelo MENU.
- sw.js e manifest.webmanifest: cache da interface para uso offline após carregamento por localhost/HTTPS.
- server.mjs: servidor local sem dependências.
- AGENTS.md e README.md: decisões, instruções e limitações.

## Validação já feita

- Sorteios completos de 75 e 100 números, sem repetição, limites e faixas BINGO.
- Validação de partidas salvas.
- Catálogo de 15 idiomas, textos de boas-vindas, sugestões de região, escolhas independentes e bandeiras.
- Verificação de sintaxe JavaScript e respostas HTTP dos arquivos.
- Ainda não houve validação visual em navegador/celular ou teste real offline em aparelho.

## Pendências e limites

- Wi-Fi e internet ainda não funcionam: botões são apresentação marcada como futura.
- Cartelas digitais, validação de vitória, integração Android e APK DEV ainda não foram implementados.
- Traduções específicas do Bingo ainda não estão completas; aparência idêntica à SINUCA não foi validada.
- Os textos de COMO JOGAR e do submenu on-line já explicam offline com papel / Wi-Fi futuro com cartelas digitais. As cinco modalidades estão nas configurações.
- SAIR no navegador salva e orienta fechar a aba; não encerra uma aba aberta pelo usuário.
- Nenhum repositório Git ou backup remoto foi configurado. Os backups são locais e não protegem contra defeito do disco.

## Como reabrir após desligamento

1. Abrir esta pasta: C:\Users\dougl\jogos\Bingo.
2. Executar `node server.mjs`.
3. Abrir http://localhost:5173 no mesmo navegador/perfil usado anteriormente para recuperar preferências e partidas locais.

O servidor precisa ser iniciado novamente após desligamento. Os arquivos do projeto permanecem no disco. Os arquivos ZIP de checkpoints ficam em backups/; não incluem o localStorage do navegador.
