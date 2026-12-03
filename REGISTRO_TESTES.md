# Registro dos testes de tracking

Código idêntico em todos os testes. Preencha **Resultado** com o que você observar de verdade (ex.: tempo para detectar, tremor, perdas do alvo, o status no canto da tela ajuda a contar).

| Condição | Hipótese | Resultado (você preenche) | Explicação |
|---|---|---|---|
| Visualização normal | Detecta rápido e o conteúdo fica estável, pois o cartão está inteiro, de frente e a imagem tem muitos pontos de contraste. | | |
| Maior distância | Detecta com mais demora e treme mais, pois o cartão ocupa poucos pixels e há menos detalhes visíveis. | | |
| Cartão inclinado | Em ângulos moderados continua rastreando; em ângulos extremos perde o alvo, pois a imagem se deforma (perspectiva) e fica diferente do target original. | | |
| Cartão parcialmente coberto | Se sobrar parte suficiente das regiões com detalhes, continua; se cobrir a área rica em pontos, perde o alvo. | | |
| Iluminação reduzida | Piora a detecção e aumenta o tremor, pois a câmera gera imagem escura e com ruído, e os pontos de contraste ficam menos nítidos. | | |

## Questão de análise
**Por que o desempenho do reconhecimento e do tracking pode mudar mesmo com o código exatamente igual?**

O código define o que mostrar, mas o reconhecimento depende da imagem que a câmera captura em cada instante. Distância, ângulo, oclusão, iluminação, foco, reflexo no papel/tela e qualidade da câmera mudam os pixels recebidos. O MindAR compara pontos de interesse (features) dessa imagem com os do arquivo `.mind`; quando esses pontos ficam menores, deformados, escondidos ou borrados, há menos correspondências e a estimativa de pose piora ou o alvo é perdido. O algoritmo é o mesmo, mas a entrada é diferente.

## Conclusão (escreva com base nos seus resultados)
*Em quais condições o tracking foi mais robusto e mais frágil? O que você mudaria no cartão (mais contraste, mais detalhes nas bordas, menos áreas lisas, impressão fosca)?*

## Para pensar (respostas curtas)
- **Bom target:** muitos detalhes distintos e bem distribuídos, bom contraste, sem áreas lisas, sem padrões repetidos e sem brilho.
- **Detectar x rastrear:** detectar é reconhecer o cartão pela primeira vez; rastrear é atualizar a pose (posição e rotação) a cada quadro.
- **Câmera se move:** os objetos virtuais acompanham o cartão, pois estão ancorados no sistema de coordenadas do target.
- **GitHub Pages x MindAR:** o Pages hospeda os arquivos por HTTPS; o MindAR faz o reconhecimento e o tracking no navegador.
