# Inteli - Instituto de Tecnologia e Liderança 

<p align="center">
<a href= "https://www.inteli.edu.br/"><img src="./documents/assets/img/inteli.png" alt="Inteli - Instituto de Tecnologia e Liderança" border="0" width=40% height=40%></a>
</p>

<br>

# Nome do projeto
"Climb.exe"
## Nome do grupo
Climb.exe's
## 👨‍🎓 Integrantes: 
- <a href="https://www.linkedin.com/in/leonardo-a-afonso-18460b242/">Leonardo Augusto Afonso</a>
- <a href="https://www.linkedin.com/in/luiz-eduardo-assis-campos-505a973aa/">Luiz Eduardo Assis Campos</a> 
- <a href="https://www.linkedin.com/in/melissa-d’angelo-0008a63a0/">Melissa Leonel D’Angelo</a> 
- <a href="https://www.linkedin.com/in/nicolas-rigolin-carrascossa-4492b2261/">Nicolas Rigolin Carrascossa</a>
- <a href="https://www.linkedin.com/in/van-carli/">Vanessa Carli Andrade</a> 
- <a href="https://www.linkedin.com/in/lisboavitor/">Vitor Medrado Lisboa</a>

## 👩‍🏫 Professores:
### Orientador(a) 
- <a href="https://www.linkedin.com/in/juliastateri/">Julia Stateri</a>
### Instrutores
- <a href="https://www.linkedin.com/in/erinaldofonseca/">Erinaldo Fonseca</a>
- <a href="https://www.linkedin.com/in/natalia-k-37a62052/">Natalia Kloeckner</a> 
- <a href="https://www.linkedin.com/in/luciano-galdino-26191b36/">Luciano Galdino</a> 
- <a href="https://www.linkedin.com/in/heloisacandello/">Heloisa Candello</a>
- <a href="https://www.linkedin.com/in/filipe-gon%C3%A7alves-08a55015b/">Filipe Gonçalves</a>

## 📜 Descrição

Bem-vindo ao jogo Climb.Exe! Este projeto é um serious game desenvolvido para ensinar conceitos de inteligência artificial de forma prática e interativa, com foco na aplicação ética da tecnologia no ambiente corporativo. Foi desenvolvido por estudantes do primeiro ano dos cursos de graduação de Adm Tec, Engenharia de Software, Ciências da Computação e Sistemas de Informação do Inteli - Instituto de Tecnologia e Liderança (turma 2026.1).

### Como Funciona?

 No Climb.Exe, o jogador assume o papel de um estagiário que ingressa na empresa fictícia Nexus Corp. A partir daí, sua jornada é evoluir dentro da organização, passando por diferentes cargos. Cada nível representa uma etapa da carreira e apresenta desafios em forma de puzzles, nos quais o jogador precisa aplicar conhecimentos de inteligência artificial. Ao longo do jogo, os conteúdos são baseados nos cursos da IBM SkillsBuild, integrando aprendizado com prática de forma dinâmica. Conforme avança, o jogador se aproxima do confronto final contra o chefe da empresa, que utiliza IA de maneira antiética.

### Objetivo:

 O objetivo do jogo é desenvolver conhecimentos em inteligência artificial, avançar na carreira dentro da empresa e, ao final, enfrentar o vilão principal, promovendo o uso ético e responsável da tecnologia.

### Aprendizado:

 O Climb.Exe ensina conceitos de inteligência artificial de forma ativa, incentivando o jogador a aprender fazendo. Além disso, o jogo reforça a importância da ética no uso da IA, preparando os jogadores para lidar com desafios reais da área.

### Diversidade: 

O Climb.Exe valoriza a diversidade e a inclusão, oferecendo diferentes tipos de personagens no jogo. Além disso, pode escolher entre 4 personagens no início do jogo para representar sua jornada. Estamos empenhados em promover uma experiência inclusiva e acolhedora para todos os jogadores.

<a href="https://graduacao.pages.git.inteli.edu.br/2026-1a/t29/g05"> Clique aqui para acessar o jogo!</a> 

## 📁 Estrutura de pastas

Dentre os arquivos e pastas presentes na raiz do projeto, definem-se:

- <b>assets</b>: aqui estão os arquivos relacionados a elementos não-estruturados deste repositório, como imagens.

- <b>documents</b>: aqui estão todos os documentos do projeto, como o Game Development Document (GDD) bem como documentos complementares, na pasta "other".

- <b>public</b>: Todo o código fonte criado para o desenvolvimento do projeto do jogo, além dos arquivos de mídia usados na execução do jogo.

- <b>README.md</b>: arquivo que serve como guia e explicação geral sobre o projeto e o jogo (o mesmo que você está lendo agora).

- <b>.gitignore</b>: arquivo que o lista os arquivos e pastas a serem ignorados pelo git ao adicionar arquivos aos commits

- <b>.gitlab-ci.yml</b>: arquivo com as configurações para deploy e build via gitlab

## 🔧 Como executar o código

### Pré-requisitos

Como o jogo utiliza o framework **Phaser 3**, as políticas de segurança dos navegadores exigem que o projeto seja executado através de um **servidor web local** para carregar os recursos visuais e sonoros. Não é possível jogar abrindo o arquivo `index.html` diretamente com um duplo clique.

### 1. Ferramentas Necessárias

Antes de começar, certifique-se de ter os seguintes softwares instalados:

- **[Git](https://git-scm.com/downloads)**: Sistema de controle de versão, essencial para clonar (baixar) o repositório do projeto para a sua máquina.

- **[Visual Studio Code (VS Code)](https://code.visualstudio.com/)**: Editor de código leve e versátil onde executaremos o projeto.

- **Live Server**: Extensão do VS Code que cria o servidor local necessário para contornar os bloqueios do navegador.

### 2. Passo a passo para rodar o jogo

**Passo 1: Baixar o código**

Abra o terminal do seu computador e execute os comandos abaixo para clonar o repositório e acessar a pasta oficial do grupo:

```bash
# Clone o repositório
git clone [https://git.inteli.edu.br/graduacao/2026-1a/t29/g05.git](https://git.inteli.edu.br/graduacao/2026-1a/t29/g05.git)

# Navegue até a pasta do projeto
cd g05
```

**Passo 2: Preparar o ambiente**

1. Abra o Visual Studio Code.
2. Vá em `File > Open Folder...` (Arquivo > Abrir Pasta...) e selecione a pasta `g05` que você acabou de acessar via terminal.
3. Se ainda não tiver a extensão Live Server instalada, vá na aba de Extensões do VS Code (ou aperte `Ctrl+Shift+X`), busque por "Live Server" e clique em instalar.

**Passo 3: Iniciar o jogo**

1. No explorador de arquivos do VS Code (barra lateral esquerda), localize o arquivo raiz chamado `index.html`.
2. Clique com o botão direito sobre o arquivo `index.html`.
3. Selecione a opção **"Open with Live Server"** (ou clique no botão **"Go Live"** na barra inferior do editor).
4. O jogo abrirá automaticamente no seu navegador padrão.

## 🗃 Histórico de lançamentos

* 0.1.0 - 13/02/2026
    - Ideia inicial do jogo e definição da narrativa;
    - Criação do mapa no Tiles;
    - Desenvolvimento das spritesheets do personagem principal e do antagonista;
    - Design da tela e botão inicial do jogo.
* 0.2.0 - 27/02/2026
    - Desenvolvimento das duas cenas principais: entrevista do estagiário (personagem principal) com a secretária e puzzle;
    - Alterações no mapa do jogo (adição da secretaria);
    - Mudanças na estrutura e design das textbox com implementação de ferramenta que possibilite o usuário inserir um nome para o personagem;
    - Implementação da dinâmica de portas (abrir e fechar com a aproximação do personagem).
* 0.3.0 - 13/03/2026
    - Implementação do som provisório;
    - Tela de seleção de personagens;
    - Criação do menu de pause
    - Tela de contextualização do usuário
    - Texto de transição entre as fases do jogo (cargos do protagonista)
* 0.4.0 - 27/03/2026
    - Criação da trilha sonora personalizada
    - Sons em momentos de interação
    - HUD de aviso ao desbloquear novas fases
    - Implementação das fases 2 e 3
    - Implementação da movimentação bidimensional no início do jogo utilizando conhecimentos de vetores e cinemática
* 0.5.0 - 10/04/2026
    - Implementação da tela de créditos (com fotos e nomes dos integrantes) 
    - Correção dos efeitos sonoros e da trilha sonora do jogo
    - Organição do código com renomeação de variáveis
    - Comentários no código
    - Implementação da animação das HUD's de exclamação (acima de cada nova fase)
    - Implementação aa feature de saída dos puzzles a partir da tecla ESC
    - Tela de tutorial pop-up da fase 3

## 📋 Licença/License

<img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/cc.svg?ref=chooser-v1"><img style="height:22px!important;margin-left:3px;vertical-align:text-bottom;" src="https://mirrors.creativecommons.org/presskit/icons/by.svg?ref=chooser-v1"><p xmlns:cc="http://creativecommons.org/ns#" xmlns:dct="http://purl.org/dc/terms/"><a property="dct:title" rel="cc:attributionURL" href="https://github.com/Intelihub/Template_M1"> MODELO GIT INTELI</a> by <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.inteli.edu.br/"> Inteli</a>, <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.linkedin.com/in/leonardo-a-afonso-18460b242/"> Leonardo Augusto Afonso</a>, <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.linkedin.com/in/luiz-eduardo-assis-campos-505a973aa/"> Luiz Eduardo Assis Campos</a>,<a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.linkedin.com/in/melissa-d’angelo-0008a63a0/"> Melissa Leonel D’Angelo</a>, <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.linkedin.com/in/nicolas-rigolin-carrascossa-4492b2261/"> Nicolas Rigolin Carrascossa</a>,<a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.linkedin.com/in/van-carli/"> Vanessa Carli de Andrade</a>, <a rel="cc:attributionURL dct:creator" property="cc:attributionName" href="https://www.linkedin.com/in/lisboavitor/"> Vitor Medrado Lisboa</a> is licensed under <a href="http://creativecommons.org/licenses/by/4.0/?ref=chooser-v1" target="_blank" rel="license noopener noreferrer" style="display:inline-block;">Attribution 4.0 International</a>.</p>


