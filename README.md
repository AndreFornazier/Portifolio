# Portfólio André Fornazier - Versão 2

Alterações aplicadas:
- Card "Aberto a oportunidades" mais interativo.
- Botões de e-mail e LinkedIn no card principal.
- Habilidades adicionadas: Photoshop, Premiere Pro, After Effects e Figma.
- Estatísticas ajustadas para Premiações e Cursos/Workshops.
- Desafio Liga Jovem adicionado ao histórico de participações.
- Área de projetos centralizada.
- Ícone do GitHub em cada projeto.
- Seção de contato com formulário para encaminhar mensagem por e-mail.

Edite os links do LinkedIn no `index.html` quando tiver o link correto do seu perfil.

- Card 3+ Grand Prix removido e somado em 9+ Premiações.

- Modais de projetos centralizados na tela.


## Como trocar as imagens

A pasta de imagens já foi criada em:

```txt
assets/images/
```

Arquivos prontos para substituir:

- `andre-foto.svg` → sua foto principal
- `lernen4change.svg` → imagem do projeto Lernen4Change
- `unity-games.svg` → imagem dos jogos em Unity
- `robotica-spike.svg` → imagem de robótica
- `seguranca-voz.svg` → imagem do protótipo com ESP32
- `liftvision.svg` → imagem do LiftVision
- `edicao-video.svg` → imagem de edição de vídeo

Você pode substituir por `.jpg`, `.png` ou `.webp`.

Exemplo:
1. Coloque sua foto como `andre.jpg` dentro de `assets/images/`.
2. Abra o `index.html`.
3. Troque:
```html
assets/images/andre-foto.svg
```
por:
```html
assets/images/andre.jpg
```

Para trocar imagem de projeto:
1. Coloque a imagem na pasta `assets/images/`.
2. Abra `script.js`.
3. Procure o projeto e altere a linha `image`.
