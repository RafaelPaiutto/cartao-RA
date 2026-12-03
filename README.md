# Cartão Profissional em Realidade Aumentada

WebAR com **MindAR + A-Frame**, publicado no **GitHub Pages**. O cartão (`assets/images/cartao.png`) é o target de image tracking.

## Como publicar (passo a passo)

1. **Compile o target.** Abra o compilador de Image Targets do MindAR (documentação oficial: https://hiukim.github.io/mind-ar-js-doc/, seção *Tools / Compile*), envie `assets/images/cartao.png`, clique em *Start* e baixe o arquivo `.mind`.
2. **Renomeie** para `targets.mind` e coloque em `assets/targets/`.
3. **Personalize** em `index.html`: troque `SUA FACULDADE`, `SEU_USUARIO` e `seu.email@exemplo.com`, e ajuste os textos de `js/app.js` se quiser.
4. **GitHub:** crie um repositório (ex.: `cartao-ra`), envie todos os arquivos (a pasta `assets/targets/targets.mind` precisa ir junto).
5. **GitHub Pages:** *Settings > Pages > Deploy from a branch > main / (root)*. A URL será `https://SEU_USUARIO.github.io/cartao-ra/`.
6. **Teste no celular:** abra a URL (HTTPS), permita a câmera e aponte para o cartão (impresso ou em outra tela).

> Não abra o `index.html` com duplo clique: a câmera exige HTTPS (ou localhost).

## Estrutura

```
cartao-ra/
├── index.html
├── css/style.css
├── js/app.js
└── assets/
    ├── images/cartao.png
    └── targets/targets.mind   <- você gera no passo 1
```

## Onde estão os conceitos de RA

| Conceito | No código |
|---|---|
| Target / image tracking | `mindar-image` + `mindar-image-target` (`index.html`) |
| Detecção x tracking | eventos `targetFound` / `targetLost` (`js/app.js`) |
| Position | blocos posicionados ao redor e acima do cartão |
| Rotation | blocos inclinados (`rotation`) e octaedro girando em loop |
| Scale | animação de entrada dos blocos e pulso do título |
| Cena 3D | `a-scene`, `a-entity`, `a-plane`, `a-text` (A-Frame) |
| Interação | toque nos botões de projeto troca o texto do bloco central |
