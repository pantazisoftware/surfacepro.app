import type { LegalDict } from "./en";

export const legalPtBr: LegalDict = {
  updated: "Última atualização: {date}",
  note: "Esta é uma tradução. Se ela for diferente da versão em inglês, vale a versão em inglês:",
  privacy: {
    meta: {
      title: "Política de privacidade",
      description: "O SurfacePro salva as medições no seu celular. Sem conta, sem anúncios, sem análise de uso. Quais dados os apps acessam, e por quê.",
    },
    title: "Privacidade.",
    tagline: "Suas medições ficam no seu celular.",
    points: [
      { name: "Conta", value: "Nenhuma" },
      { name: "Anúncios", value: "Nenhum" },
      { name: "Análise e rastreamento no app", value: "Nenhum" },
      { name: "Nossos servidores", value: "Nenhum" },
    ],
    body: `
## Resumo
O SurfacePro (“nós”, “nosso”, “o app”) é uma ferramenta de medição de superfícies para iPhone e Android. Esta política explica quais dados o app acessa, como eles são usados e quais são os seus direitos.

## Câmera
- **Finalidade:** medir superfícies em realidade aumentada, com o ARKit no iPhone e o Google Play Services para RA no Android.
- **Armazenamento:** a imagem da câmera é processada em tempo real no seu dispositivo. Não gravamos, transmitimos nem armazenamos vídeo.
- **Capturas de tela opcionais:** se você ativar a captura de tela em “Settings” (Ajustes), uma captura de tela é salva no seu dispositivo com cada medição.

## Localização
- **Finalidade:** colocar os cantos em coordenadas reais nas medições por GPS e, se você quiser, associar uma localização às medições em AR.
- **Armazenamento:** as coordenadas são salvas no seu dispositivo como parte das medições salvas.
- **Controle:** você pode desativar a localização nas medições em AR em “Settings” (Ajustes). Percorrer uma divisa a pé exige acesso à localização.
- **Nomes de lugares:** quando você salva uma medição que tem uma localização, as coordenadas dela são enviadas ao serviço de geocodificação do sistema do seu celular (Apple no iPhone, Google no Android), para obter a cidade e a região.
- **Mapas:** os mapas são exibidos com o Apple Maps no iPhone e o Google Maps no Android.

## Movimento e sensores
O barômetro, quando disponível, é usado para a altitude e a declividade nas medições por GPS. O AR usa sensores de movimento para acompanhar as superfícies. Os valores de altitude são salvos no seu dispositivo com a medição e não são enviados para nós.

## Medições
- **Armazenamento:** as áreas, os perímetros, os pontos e as anotações são salvos no seu dispositivo. Não temos acesso a esses dados.
- **Exportação:** os arquivos PDF, KML, GPX e CSV são criados no seu dispositivo e só são compartilhados quando você os compartilha.
- **Links de mapa:** se você escolher “Share Map Link” (Compartilhar link do mapa), as coordenadas da forma são escritas em um link para geojson.io, um visualizador de mapas de terceiros. Elas só são compartilhadas quando você envia ou abre esse link.
- **“Recently Deleted” (Apagados recentemente):** as medições apagadas ficam no seu dispositivo por {trashDays} dias, para que você possa recuperá-las, e depois são removidas.
- **Backups do dispositivo:** se você faz backup do celular com a Apple ou o Google, os dados do app podem fazer parte desse backup.

## Compras
O Pro é uma compra única no app, processada pela Apple por meio da App Store ou pelo Google por meio do Google Play. Não recebemos nem armazenamos dados de pagamento. O app verifica a sua compra com o serviço da própria loja. Nenhum outro serviço de compras é usado.

## O que não coletamos
- Seu nome, endereço de e-mail ou outros identificadores
- Dados de análise ou de publicidade
- Suas medições, fotos ou localização. Não temos servidores que possam recebê-las.

## Serviços da Apple e do Google
No Android, o AR funciona com o Google Play Services para RA (ARCore), fornecido pela Google LLC e regido pela [Política de Privacidade do Google](https://policies.google.com/privacy). A mesma política abrange o Google Maps e o Google Play. Os serviços da Apple são abrangidos pela [Política de Privacidade da Apple](https://www.apple.com/legal/privacy/).

## Este site
Não usamos cookies de publicidade em surfacepro.app. Contamos as visitas com o Repora (repora.ro). Ele recebe as páginas que você abre e a página de onde você veio, até onde você rola, os cliques repetidos e os erros de uma página, os cliques nos botões das lojas, quais ferramentas gratuitas você usa, a largura da sua tela e dados técnicos, como o seu endereço IP e o tipo de navegador.

- **Antes da sua resposta:** o Repora funciona desde a primeira página e não guarda nada no seu dispositivo. Ele reconhece o seu navegador pelo endereço IP e pelo tipo até o fim do dia.
- **Se você aceitar:** o navegador guarda um identificador aleatório, para reconhecermos visitas futuras.
- **Se você recusar:** o Repora é bloqueado e o identificador é apagado.
- **Mudar a resposta:** use “Configurações de cookies” no fim de cada página. Só o seu navegador se lembra da resposta.

Os nomes e o conteúdo dos arquivos que você abre nas ferramentas de mapas, e o que você digita nas calculadoras, não fazem parte das estatísticas.

O site é hospedado na Cloudflare, que processa dados técnicos, como endereços IP, para entregar as páginas. Ela também informa à página a que país pertence o seu endereço IP, para que a página possa mostrar pés ou metros e sugerir o seu idioma. Não armazenamos essa informação. Se você escolher um idioma, só o seu navegador se lembra dele. O selo no rodapé é carregado de webscore.now. As ferramentas de mapas abrem seus arquivos no navegador e nunca os enviam para nós. Quando você abre um arquivo ou digita coordenadas no visualizador KML ou na exportação para o Google Earth, o mapa de fundo é carregado do OpenStreetMap, que então recebe o seu endereço IP e a parte do mapa que você está vendo. Aplica-se a [política de privacidade do OpenStreetMap](https://osmfoundation.org/wiki/Privacy_Policy).

## Crianças
O SurfacePro não coleta intencionalmente dados de crianças com menos de 13 anos. O app não precisa de informações pessoais para funcionar.

## Seus direitos
- **Acesso:** veja no app todas as medições salvas.
- **Exclusão:** apague medições individuais, ou remova o app para apagar tudo o que está salvo no dispositivo.
- **Exportação:** exporte medições a qualquer momento com o Pro.

## Alterações
Podemos atualizar esta política. A data no topo indica a versão mais recente.

## Contato
Ficou com alguma dúvida? Escreva para [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Termos de serviço",
      description: "Termos de serviço do SurfacePro, o app para medir áreas no iPhone e Android: precisão, compra única do Pro, reembolsos e uso aceitável.",
    },
    title: "Termos.",
    tagline: "As medições são estimativas, sem valor legal.",
    points: [
      { name: "Pro", value: "Um pagamento, sem assinatura" },
      { name: "Reembolsos", value: "Pela Apple ou pelo Google" },
      { name: "Lei aplicável", value: "Romênia" },
    ],
    body: `
## 1. Aceitação
Ao baixar, instalar ou usar o SurfacePro (“o app”), você aceita estes Termos de serviço. Se não concordar, não use o app.

## 2. O serviço
O SurfacePro é uma ferramenta de medição de superfícies para iPhone e Android. Ele mede de duas formas:
- **AR:** usa a câmera e a realidade aumentada para colocar pontos de medição.
- **GPS:** coloca pontos em coordenadas reais, ao percorrer uma divisa a pé ou ao marcar pontos em um mapa.

## 3. Precisão das medições
O SurfacePro é um auxiliar prático de medição, não um instrumento de topografia certificado.
- As medições são **estimativas**. Elas variam com o hardware do dispositivo, as condições, a iluminação, o tipo de superfície e o sinal de GPS.
- A precisão do AR depende do dispositivo. O LiDAR e os sensores de profundidade podem melhorá-la.
- A precisão do GPS depende do sinal de satélite e pode variar vários metros. As imagens do mapa podem estar desatualizadas ou levemente deslocadas.
- **Não confie no SurfacePro para levantamentos legais, limites de propriedade, engenharia de construção ou qualquer uso em que um erro de medição possa causar perdas financeiras, disputas de propriedade ou riscos à segurança.**
- Para fins profissionais ou legais, consulte um topógrafo habilitado.

## 4. Compra no app

### Grátis
A versão grátis inclui até {freePoints} pontos por forma e {freeSaves} medições salvas.

### Pro
- Uma única compra desbloqueia todos os recursos do Pro, incluindo até {proPoints} pontos por forma, medições salvas sem limite, várias formas em uma medição, pastas, exportação em PDF, KML, GPX e CSV, links de mapa, distâncias entre formas e anotações no desenho.
- Não há assinatura nem cobranças recorrentes.
- O preço é exibido no app antes da compra.
- O pagamento é cobrado na sua conta Apple ou Google quando você confirma a compra.
- A App Store e o Google Play são independentes. Uma compra em uma das lojas não desbloqueia o Pro na outra.

### Reembolsos
As compras são processadas pela loja em que você comprou, e os pedidos de reembolso são feitos a essa loja: [reembolsos da Apple](https://support.apple.com/118223) ou [reembolsos do Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Uso aceitável
Use o SurfacePro apenas para fins lícitos. Não é permitido:
- Usar o app para invadir propriedade alheia ou para medir propriedades que você não tem autorização para acessar
- Fazer engenharia reversa, descompilar ou desmontar o app
- Redistribuir, sublicenciar ou revender o app ou o seu conteúdo
- Usar o app de qualquer forma que viole as leis ou os regulamentos aplicáveis

## 6. Propriedade intelectual
O SurfacePro, incluindo o seu design, código, gráficos e conteúdo, é propriedade do desenvolvedor e é protegido pelas leis de direitos autorais e de propriedade intelectual. Você recebe uma licença limitada, não exclusiva e intransferível para usar o app em medições pessoais ou profissionais.

## 7. Privacidade
O uso do SurfacePro também é regido pela nossa [Política de privacidade](privacy). Ao usar o app, você concorda com as práticas de dados descritas nela.

## 8. Limitação de responsabilidade
Na extensão máxima permitida por lei:
- O SurfacePro é fornecido “no estado em que se encontra”, sem garantias de qualquer tipo, expressas ou implícitas.
- Não garantimos que as medições sejam exatas, completas ou livres de erros.
- Não somos responsáveis por quaisquer danos resultantes do uso ou da impossibilidade de uso do app, incluindo danos diretos, indiretos, incidentais ou consequentes.
- Nossa responsabilidade total não excederá o valor que você pagou pelo app nos 12 meses anteriores à reclamação.

## 9. Indenização
Você concorda em indenizar e isentar de responsabilidade o desenvolvedor por quaisquer reclamações, perdas ou danos resultantes do seu uso do SurfacePro, incluindo a confiança depositada nas medições fornecidas pelo app.

## 10. Rescisão
Podemos encerrar ou suspender o seu acesso ao app a qualquer momento, sem aviso prévio, por uma conduta que consideremos violar estes Termos ou ser prejudicial a outros usuários ou ao app.

## 11. Alterações
Podemos atualizar estes Termos periodicamente. Se você continuar a usar o app depois das alterações, aceita os novos termos. As alterações significativas serão comunicadas por meio de atualizações do app.

## 12. Lei aplicável
Estes Termos são regidos pelas leis da Romênia, sem considerar as disposições sobre conflitos de leis.

## 13. Termos das lojas
No iPhone, o seu uso também está sujeito ao [Contrato de Licença de Usuário Final Padrão](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) da Apple. No Android, também se aplicam os [Termos de Serviço do Google Play](https://play.google.com/about/play-terms/).

## 14. Contato
Ficou com alguma dúvida? Escreva para [{email}](mailto:{email}).
`,
  },
};
