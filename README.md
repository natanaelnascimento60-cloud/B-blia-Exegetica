# Bíblia Teológica: aplicativo web (PWA)

Bíblia de estudo que funciona **no navegador e como aplicativo instalado**, online ou **offline**: Bíblias, interlinear, dicionários, comentários, devocionais, Harpa Cristã, ferramentas de estudo e IA (Gemini).

> ⚠️ **Antes de publicar, leia `LEIA-ME-DIREITOS.md`.** O site é público e o pacote inclui obras de terceiros.

## O que tem aqui

| Item | Para quê |
|---|---|
| `index.html` | o aplicativo inteiro (inclui as Bíblias principais) |
| `assets/` | arquivos de dados (dicionários, léxicos, comentários, Harpa…), um por arquivo `.txt` |
| `sw.js` | service worker: guarda o app para abrir offline |
| `manifest.webmanifest`, `icons/` | tornam o site instalável como aplicativo |
| `.nojekyll` | evita que o GitHub processe os arquivos (obrigatório) |
| `ARQUIVOS.csv` | lista de todos os arquivos de dados, tamanhos e avaliação de direitos |

Os ZIPs foram divididos por grupo para facilitar o envio: **01-APP-base** (obrigatório) e **02 a 06** (dados). Descompacte todos **na mesma pasta**: os arquivos de dados caem juntos em `assets/`.

## Publicar no GitHub Pages (pelo celular/tablet ou computador)

1. Crie uma conta em **github.com** e toque em **New repository** (Novo repositório). Nome sugerido: `biblia-teologica`. Marque **Public**.
2. Descompacte o ZIP `01-APP-base` no aparelho (no Android: *Meus Arquivos → toque no ZIP → Extrair*).
3. No repositório, toque em **Add file → Upload files** e envie todo o conteúdo da pasta (`index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll`, a pasta `icons`, os `.md` e o `ARQUIVOS.csv`). Toque em **Commit changes**.
   - O GitHub aceita até **100 arquivos por envio** e **25 MB por arquivo** pelo navegador (o maior arquivo daqui tem 14,5 MB).
   - Se `.nojekyll` não aparecer na lista de arquivos do seu aparelho (arquivos que começam com ponto ficam ocultos), crie-o no GitHub: **Add file → Create new file**, nome `.nojekyll`, conteúdo vazio, *Commit*.
4. Repita o passo 3 para cada ZIP de dados que quiser publicar (descompacte e envie a pasta `assets`). Cada ZIP tem menos de 100 arquivos. Faça um envio por ZIP.
5. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, branch **main**, pasta **/ (root)** e toque em **Save**.
6. Em 1 a 3 minutos o site estará em `https://SEU-USUARIO.github.io/biblia-teologica/`. 🎉

**Pelo computador (Git):**
```
git clone https://github.com/SEU-USUARIO/biblia-teologica.git
# copie para dentro da pasta clonada: index.html, sw.js, manifest.webmanifest, .nojekyll, icons/, assets/ ...
cd biblia-teologica
git add -A && git commit -m "Publica o app" && git push
```
(O limite do `git push` é de 100 MB por arquivo; o repositório completo tem cerca de 250 MB. O GitHub recomenda manter repositórios abaixo de 1 GB.)

## Instalar como aplicativo

Abra o endereço do site e, no **Chrome (Android)**: menu ⋮ → **Instalar app**. No **iPhone/iPad (Safari)**: Compartilhar → **Adicionar à Tela de Início**. No computador (Chrome/Edge): ícone de instalar na barra de endereço. Também há o botão em *Configurações → Instalar como aplicativo*.

## Usar offline

- O app (tela e Bíblias) fica salvo automaticamente na primeira visita.
- Os arquivos de dados (dicionários, comentários, Harpa…) são salvos **depois do primeiro uso** de cada um, ou todos de uma vez em **Configurações → Uso offline → Baixar tudo** (use Wi-Fi, são cerca de 230 MB se você publicou tudo).
- Sem internet, só a IA fica indisponível.

## Inteligência artificial (Gemini)

1. Gere uma chave gratuita em **aistudio.google.com** (Get API key).
2. No app: **Configurações → Inteligência artificial**, cole a chave e toque em **Salvar chave**. Use **Testar conexão**.
3. Escolha *Automática* (troca de modelo sozinho se um falhar) e marque **Assinante Gemini** se tiver plano pago.

A chave fica **somente no aparelho de cada usuário**. Nunca a coloque em arquivos do repositório.

## Atualizar o app

Substitua os arquivos no GitHub (por exemplo, o novo `index.html` e o `sw.js`). O app **se atualiza sozinho**: quem abrir com internet baixa a versão nova em segundo plano e a vê na abertura seguinte. Para forçar a troca em todos os aparelhos de uma vez, aumente o número da versão em `sw.js` (`const V='bt-v2'` → `'bt-v3'`).

## Site privado (opcional)

GitHub Pages sempre publica de forma pública (salvo planos corporativos). Para restringir o acesso a pessoas específicas, hospede os mesmos arquivos em um serviço com login (por exemplo, Cloudflare Pages com Cloudflare Access, ou Netlify com proteção por senha). Confira os planos e limites atuais de cada serviço.

## Próximo passo: aplicativo de loja (Android/iOS)

Com o site publicado em HTTPS, há dois caminhos:

- **PWABuilder** (mais simples): acesse **pwabuilder.com**, informe o endereço do site e gere o pacote **Android** (AAB/APK). Para publicar na Google Play é preciso uma conta de desenvolvedor.
- **Capacitor** (aplicativo nativo com a mesma base):
```
npm init -y
npm i @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap init "Bíblia Teológica" br.com.seuapp --web-dir=.
npx cap add android
npx cap sync
npx cap open android      # abre o Android Studio: Build → Generate Signed Bundle/APK
```
O iOS exige um Mac com Xcode e conta Apple Developer.

## Problemas comuns

- **Página em branco / 404:** confirme que o Pages está em *main* / *(root)* e que `index.html` está na raiz do repositório.
- **“Dicionário ainda não foi baixado”:** o arquivo daquele grupo não foi enviado, ou você está offline antes do primeiro uso.
- **App não atualiza:** feche e abra o app duas vezes com internet; se persistir, aumente a versão em `sw.js`.
- **Virou só um atalho, sem ícone de app:** abra *Configurações → Instalar como aplicativo* (ou a faixa “Instalar aplicativo” na tela inicial) e toque em Instalar. Confira se `manifest.webmanifest`, `sw.js` e a pasta `icons/` estão na raiz do repositório.
