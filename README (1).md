# Site surpresa para a Isis 💖

Site estático (HTML + CSS + JS puro), sem build, pronto para a Vercel.

## Estrutura

```
index.html
style.css
config.js      <- edite aqui textos, datas, nomes de fotos/vídeos
script.js
fotos/         <- crie esta pasta e coloque as fotos (foto1.jpg, foto2.jpg ...)
videos/        <- crie esta pasta e coloque os vídeos (video1.mp4 ...)
musica/        <- (opcional) mp3 de fundo
```

## O que editar

Tudo em `config.js`:
- `inicioNamoro`: data e hora do início do namoro (alimenta o contador)
- `mensagens`: suas mensagens de amor
- `galeria`: pasta, quantidade de fotos e legendas; `videos`: onde cada vídeo entra na galeria
- `motivos`: lista "por que eu te amo"
- `cartaTexto`: carta final (use `\n` para quebrar linha)
- `musica`: caminho de um mp3 (deixe `""` para não ter)

Se o nome do arquivo não bater, o espaço mostra "Coloque sua foto aqui" com o nome esperado.

## Dicas para celular

- Reduza as fotos para ~1200px de largura (JPG) e os vídeos para até ~20MB, para abrir rápido no 4G.
- Vídeos em `.mp4` (H.264) funcionam em iPhone e Android.
- Teste local: `npx serve .` e abra o IP da sua rede no celular.

## Publicar na Vercel

**Pelo site:** crie um repositório no GitHub com estes arquivos, entre em vercel.com, "Add New Project", importe o repositório e clique em Deploy (Framework: "Other", sem build command).

**Pela linha de comando:**
```
npm i -g vercel
vercel --prod
```
(na pasta do projeto; responda "N" para "link to existing project" e aceite os padrões)

Você recebe um link `https://nome-do-projeto.vercel.app`. Dá para trocar o nome do projeto nas configurações para algo como `isis-te-amo.vercel.app`.

## Galeria

- Fotos: `fotos/foto1.jpg` ... `fotos/foto36.jpg` (jpg, jpeg, png ou webp). Formato HEIC do iPhone não abre no navegador: exporte como JPG.
- Vídeos: `videos/video1.mp4`, etc., posicionados com `depoisDaFoto` no `config.js`.
- Para a versão final, deixe `esconderFaltando: true` para sumirem os espaços sem foto.
