import type { LegalDict } from "./en";

export const legalPt: LegalDict = {
  updated: "Última atualização: {date}",
  note: "Isto é uma tradução. Se for diferente da versão em inglês, aplica-se a versão em inglês:",
  privacy: {
    meta: {
      title: "Política de privacidade",
      description: "O SurfacePro guarda as medições no seu telefone. Sem conta, sem anúncios, sem análise de utilização. A que dados acedem as apps, e porquê.",
    },
    title: "Privacidade.",
    tagline: "As suas medições ficam no seu telefone.",
    points: [
      { name: "Conta", value: "Nenhuma" },
      { name: "Anúncios", value: "Nenhum" },
      { name: "Análise e rastreio na app", value: "Nenhum" },
      { name: "Os nossos servidores", value: "Nenhum" },
    ],
    body: `
## Resumo
O SurfacePro (“nós”, “nosso”, “a app”) é uma ferramenta de medição de superfícies para iPhone e Android. Esta política explica a que dados a app acede, como são utilizados e quais são os seus direitos.

## Câmara
- **Finalidade:** medir superfícies em realidade aumentada, com o ARKit no iPhone e os Serviços Google Play para RA no Android.
- **Armazenamento:** a imagem da câmara é processada em tempo real no seu dispositivo. Não gravamos, transmitimos nem guardamos vídeo.
- **Capturas de ecrã opcionais:** se ativar a captura de ecrã em “Settings” (Definições), é guardada no seu dispositivo uma captura de ecrã com cada medição.

## Localização
- **Finalidade:** colocar os cantos em coordenadas reais nas medições por GPS e, se assim o escolher, associar uma localização às medições em AR.
- **Armazenamento:** as coordenadas são guardadas no seu dispositivo como parte das medições guardadas.
- **Controlo:** pode desativar a localização nas medições em AR em “Settings” (Definições). Percorrer um limite a pé requer acesso à localização.
- **Nomes de lugares:** quando guarda uma medição que tem uma localização, as respetivas coordenadas são enviadas para o serviço de geocodificação do sistema do seu telefone (Apple no iPhone, Google no Android), para obter a localidade e a região.
- **Mapas:** os mapas são apresentados com o Apple Maps no iPhone e o Google Maps no Android.

## Movimento e sensores
O barómetro, quando disponível, é utilizado para a altitude e o declive nas medições por GPS. O AR utiliza sensores de movimento para seguir as superfícies. Os valores de altitude são guardados no seu dispositivo com a medição e não nos são enviados.

## Medições
- **Armazenamento:** as áreas, os perímetros, os pontos e as anotações são guardados no seu dispositivo. Não temos acesso a esses dados.
- **Exportação:** os ficheiros PDF, KML, GPX e CSV são criados no seu dispositivo e só são partilhados quando o utilizador os partilha.
- **Links de mapa:** se escolher “Share Map Link” (Partilhar link do mapa), as coordenadas da forma são escritas num link para geojson.io, um visualizador de mapas de terceiros. Só são partilhadas quando envia ou abre esse link.
- **“Recently Deleted” (Apagados recentemente):** as medições apagadas ficam no seu dispositivo durante {trashDays} dias, para que as possa recuperar, e depois são removidas.
- **Cópias de segurança do dispositivo:** se fizer uma cópia de segurança do telefone com a Apple ou a Google, os dados da app podem fazer parte dessa cópia.

## Compras
O Pro é uma compra única na app, processada pela Apple através da App Store ou pela Google através do Google Play. Não recebemos nem guardamos dados de pagamento. A app verifica a sua compra com o serviço da própria loja. Não é utilizado nenhum outro serviço de compras.

## O que não recolhemos
- O seu nome, endereço de email ou outros identificadores
- Dados de análise ou de publicidade
- As suas medições, fotografias ou localização. Não temos servidores que os possam receber.

## Serviços da Apple e da Google
No Android, o AR funciona com os Serviços Google Play para RA (ARCore), fornecidos pela Google LLC e regidos pela [Política de Privacidade da Google](https://policies.google.com/privacy). A mesma política abrange o Google Maps e o Google Play. Os serviços da Apple são abrangidos pela [Política de Privacidade da Apple](https://www.apple.com/legal/privacy/).

## Este site
Não utilizamos cookies de publicidade em surfacepro.app. Contamos as visitas com o Repora (repora.ro). Recebe as páginas que abre e a página de onde vem, até onde desliza, os cliques repetidos e os erros de uma página, os cliques nos botões das lojas, que ferramentas gratuitas usa, a largura do seu ecrã e dados técnicos, como o seu endereço IP e o tipo de navegador.

- **Antes de responder:** o Repora funciona desde a primeira página e não guarda nada no seu dispositivo. Reconhece o seu navegador pelo endereço IP e pelo tipo até ao fim do dia.
- **Se aceitar:** o seu navegador guarda um identificador aleatório, para podermos reconhecer visitas posteriores.
- **Se recusar:** o Repora é bloqueado e o identificador é eliminado.
- **Alterar a resposta:** use “Definições de cookies” no fundo de cada página. Só o seu navegador memoriza a resposta.

Os nomes e o conteúdo dos ficheiros que abre nas ferramentas de mapas, e o que escreve nas calculadoras, não fazem parte das estatísticas.

O site está alojado na Cloudflare, que trata dados técnicos, como endereços IP, para apresentar as páginas. Também indica à página a que país pertence o seu endereço IP, para que a página possa mostrar pés ou metros e sugerir o seu idioma. Não guardamos essa informação. Se escolher um idioma, só o seu navegador o memoriza. O selo no rodapé é carregado a partir de webscore.now. As ferramentas de mapas abrem os seus ficheiros no navegador e nunca no-los enviam. Quando abre um ficheiro ou introduz coordenadas no visualizador KML ou na exportação para o Google Earth, o mapa de fundo é carregado do OpenStreetMap, que recebe então o seu endereço IP e a parte do mapa que está a ver. Aplica-se a [política de privacidade do OpenStreetMap](https://osmfoundation.org/wiki/Privacy_Policy).

## Crianças
O SurfacePro não recolhe intencionalmente dados de crianças com menos de 13 anos. A app não precisa de informações pessoais para funcionar.

## Os seus direitos
- **Acesso:** veja na app todas as medições guardadas.
- **Eliminação:** apague medições individuais, ou remova a app para apagar tudo o que está guardado no dispositivo.
- **Exportação:** exporte medições em qualquer momento com o Pro.

## Alterações
Podemos atualizar esta política. A data no topo indica a versão mais recente.

## Contacto
Tem perguntas? Escreva para [{email}](mailto:{email}).
`,
  },
  terms: {
    meta: {
      title: "Termos de serviço",
      description: "Termos de serviço do SurfacePro, a app para medir áreas no iPhone e Android: precisão, compra única do Pro, reembolsos e utilização aceitável.",
    },
    title: "Termos.",
    tagline: "As medições são estimativas, sem valor legal.",
    points: [
      { name: "Pro", value: "Um pagamento, sem subscrição" },
      { name: "Reembolsos", value: "Pela Apple ou pela Google" },
      { name: "Lei aplicável", value: "Roménia" },
    ],
    body: `
## 1. Aceitação
Ao descarregar, instalar ou utilizar o SurfacePro (“a app”), aceita estes Termos de serviço. Se não concordar, não utilize a app.

## 2. O serviço
O SurfacePro é uma ferramenta de medição de superfícies para iPhone e Android. Mede de duas formas:
- **AR:** utiliza a câmara e a realidade aumentada para colocar pontos de medição.
- **GPS:** coloca pontos em coordenadas reais, ao percorrer um limite a pé ou ao marcar pontos num mapa.

## 3. Precisão das medições
O SurfacePro é um auxiliar prático de medição, não um instrumento de topografia certificado.
- As medições são **estimativas**. Variam com o hardware do dispositivo, as condições, a iluminação, o tipo de superfície e o sinal de GPS.
- A precisão do AR depende do dispositivo. O LiDAR e os sensores de profundidade podem melhorá-la.
- A precisão do GPS depende do sinal de satélite e pode variar vários metros. As imagens do mapa podem estar desatualizadas ou ligeiramente desviadas.
- **Não confie no SurfacePro para levantamentos legais, limites de propriedade, engenharia de construção ou qualquer utilização em que um erro de medição possa causar perdas financeiras, litígios de propriedade ou riscos de segurança.**
- Para fins profissionais ou legais, consulte um topógrafo habilitado.

## 4. Compra na app

### Grátis
A versão grátis inclui até {freePoints} pontos por forma e {freeSaves} medições guardadas.

### Pro
- Uma única compra desbloqueia todas as funcionalidades do Pro, incluindo até {proPoints} pontos por forma, medições guardadas sem limite, várias formas numa medição, pastas, exportação em PDF, KML, GPX e CSV, links de mapa, distâncias entre formas e anotações no desenho.
- Não há subscrição nem cobranças recorrentes.
- O preço é apresentado na app antes da compra.
- O pagamento é cobrado na sua conta Apple ou Google quando confirma a compra.
- A App Store e o Google Play são independentes. Uma compra numa das lojas não desbloqueia o Pro na outra.

### Reembolsos
As compras são processadas pela loja onde comprou, e os pedidos de reembolso são feitos a essa loja: [reembolsos da Apple](https://support.apple.com/118223) ou [reembolsos do Google Play](https://support.google.com/googleplay/answer/2479637).

## 5. Utilização aceitável
Utilize o SurfacePro apenas para fins lícitos. Não é permitido:
- Utilizar a app para entrar em propriedade alheia ou para medir propriedades a que não tem autorização para aceder
- Fazer engenharia inversa, descompilar ou desmontar a app
- Redistribuir, sublicenciar ou revender a app ou o seu conteúdo
- Utilizar a app de qualquer forma que viole as leis ou os regulamentos aplicáveis

## 6. Propriedade intelectual
O SurfacePro, incluindo o seu design, código, gráficos e conteúdo, é propriedade do programador e está protegido pelas leis de direitos de autor e de propriedade intelectual. É-lhe concedida uma licença limitada, não exclusiva e intransmissível para utilizar a app em medições pessoais ou profissionais.

## 7. Privacidade
A utilização do SurfacePro rege-se também pela nossa [Política de privacidade](privacy). Ao utilizar a app, dá o seu consentimento às práticas de dados aí descritas.

## 8. Limitação de responsabilidade
Na extensão máxima permitida por lei:
- O SurfacePro é fornecido “tal como está”, sem garantias de qualquer tipo, expressas ou implícitas.
- Não garantimos que as medições sejam exatas, completas ou isentas de erros.
- Não somos responsáveis por quaisquer danos resultantes da utilização ou da impossibilidade de utilização da app, incluindo danos diretos, indiretos, incidentais ou consequentes.
- A nossa responsabilidade total não excederá o montante que pagou pela app nos 12 meses anteriores à reclamação.

## 9. Indemnização
Aceita indemnizar e isentar de responsabilidade o programador por quaisquer reclamações, perdas ou danos resultantes da sua utilização do SurfacePro, incluindo a confiança depositada nas medições fornecidas pela app.

## 10. Cessação
Podemos cessar ou suspender o seu acesso à app em qualquer momento, sem aviso prévio, por uma conduta que consideremos violar estes Termos ou ser prejudicial para outros utilizadores ou para a app.

## 11. Alterações
Podemos atualizar estes Termos periodicamente. Se continuar a utilizar a app depois das alterações, aceita os novos termos. As alterações significativas serão comunicadas através de atualizações da app.

## 12. Lei aplicável
Estes Termos regem-se pelas leis da Roménia, sem ter em conta as disposições sobre conflitos de leis.

## 13. Termos das lojas
No iPhone, a sua utilização está também sujeita ao [Contrato de Licença de Utilizador Final Padrão](https://www.apple.com/legal/internet-services/itunes/dev/stdeula/) da Apple. No Android, aplicam-se também os [Termos de Utilização do Google Play](https://play.google.com/about/play-terms/).

## 14. Contacto
Tem perguntas? Escreva para [{email}](mailto:{email}).
`,
  },
};
