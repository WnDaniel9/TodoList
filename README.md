<div align="center">

<img src="public/favicon.svg" alt="Logo wn" width="72" />

# to-do list

**Uma lista de tarefas com visual liquid glass, neon e muitos detalhes de produto de verdade.**

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-1a1a1a?style=for-the-badge&logo=vite&logoColor=FFD62E)
![JavaScript](https://img.shields.io/badge/JavaScript-1a1a1a?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![CSS3](https://img.shields.io/badge/CSS3-1a1a1a?style=for-the-badge&logo=css3&logoColor=1572B6)
![Licença MIT](https://img.shields.io/badge/licença-MIT-35e07a?style=for-the-badge)

[Ver demo](https://WnDaniel9.github.io/TodoList/) · [Portfólio](https://danielwnsite.vercel.app/) · [Reportar um problema](https://github.com/WnDaniel9/TodoList/issues)

<img src="docs/01-caixa-de-entrada.png" alt="Caixa de entrada do to-do list" width="900" />

</div>

---

## Sobre o projeto

Este projeto nasceu como uma lista de tarefas simples, feita para estudar React. A **versão 2** é uma reescrita completa: o objetivo foi levar uma ideia básica ao nível de um aplicativo de produtividade de verdade, inspirado em ferramentas como Todoist e Linear, com um visual próprio em **liquid glass** e detalhes em **verde neon**.

Tudo roda no navegador e fica salvo no `localStorage`, então não precisa de servidor nem de conta.

## Funcionalidades

**Tarefas**

- Criar, editar (duplo clique), concluir e excluir tarefas
- **Prioridades** de P1 a P4, que mudam a cor do checkbox
- **Subtarefas** com contador de progresso
- **Arrastar e soltar** para reordenar (modo "Manual")
- Pesquisa, filtro por status e categoria, e ordenação por data, prioridade ou ordem alfabética
- **Adição rápida em linguagem natural**: digite `estudar react amanhã #estudos p1` e a data, a categoria e a prioridade são preenchidas sozinhas

**Organização**

- **Agenda** em lista, agrupada por dia, com seção de tarefas atrasadas
- **Calendário mensal** com marcação das tarefas de cada dia
- **Projetos** por categoria, com barra de progresso (clicar abre a lista já filtrada)
- **Estatísticas**: concluídas hoje e na semana, sequência de dias, tempo de foco e gráfico dos últimos 7 dias
- **Modo foco** com timer Pomodoro (25 min de foco e 5 de pausa) ligado a uma tarefa

**Experiência**

- Animação de conclusão: o checkbox quadrado se preenche, o check é desenhado e um anel se expande
- **Desfazer** ao concluir ou excluir, e **lixeira** para recuperar tarefas
- **Paleta de comandos** (`Ctrl + K`) e atalhos de teclado
- **Tema claro e escuro** e **4 cores de destaque** (verde, ciano, violeta e rosa)
- Barra lateral que abre no hover, com opção de fixar
- **Exportar e importar backup** em JSON
- Layout responsivo, com barra de navegação inferior no celular
- Respeita a preferência de movimento reduzido do sistema

## Capturas de tela

<table>
  <tr>
    <td><img src="docs/02-sidebar.png" alt="Barra lateral expandida" /></td>
    <td><img src="docs/03-agenda-calendario.png" alt="Agenda em modo calendário" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Barra lateral expandida no hover</sub></td>
    <td align="center"><sub>Agenda com calendário mensal</sub></td>
  </tr>
  <tr>
    <td><img src="docs/04-projetos.png" alt="Projetos por categoria" /></td>
    <td><img src="docs/05-estatisticas.png" alt="Estatísticas" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Projetos com efeito tilt nos cards</sub></td>
    <td align="center"><sub>Estatísticas</sub></td>
  </tr>
  <tr>
    <td><img src="docs/06-paleta-de-comandos.png" alt="Paleta de comandos" /></td>
    <td><img src="docs/07-adicao-rapida.png" alt="Adição rápida em linguagem natural" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Paleta de comandos (Ctrl + K)</sub></td>
    <td align="center"><sub>Adição rápida em linguagem natural</sub></td>
  </tr>
  <tr>
    <td><img src="docs/08-tema-claro.png" alt="Tema claro" /></td>
    <td align="center"><img src="docs/09-mobile.png" alt="Versão mobile" width="230" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Tema claro</sub></td>
    <td align="center"><sub>Versão mobile</sub></td>
  </tr>
</table>

## Como usar

### Adição rápida

Ao criar uma tarefa, o texto é interpretado enquanto você digita. Os trechos reconhecidos viram etiquetas e saem do título.

| Você digita                             | Resultado                                   |
| --------------------------------------- | ------------------------------------------- |
| `hoje`, `amanhã`, `depois de amanhã`    | Data de vencimento                          |
| `em 3 dias`                             | Data daqui a 3 dias                         |
| `sexta`, `segunda-feira`...             | Próxima ocorrência desse dia                |
| `25/12`                                 | Data (se já passou, vai para o próximo ano) |
| `#estudos`, `#trabalho`...              | Categoria                                   |
| `p1`, `p2`, `p3`, `p4` (ou `!1` a `!4`) | Prioridade                                  |

Exemplo: `Ligar para o cliente amanhã #trabalho p1`

### Atalhos de teclado

| Atalho       | Ação                                              |
| ------------ | ------------------------------------------------- |
| `Ctrl + K`   | Abrir a paleta de comandos                        |
| `N`          | Nova tarefa                                       |
| `/`          | Pesquisar                                         |
| `1` a `4`    | Caixa de entrada, Agenda, Projetos e Estatísticas |
| `Esc`        | Fechar formulário ou janela                       |
| Duplo clique | Editar a tarefa                                   |

## Tecnologias

- [React](https://react.dev/) com hooks (`useState`, `useEffect`, `useRef`, `useMemo`) e um hook próprio, `useLocalStorage`
- [Vite](https://vitejs.dev/) para desenvolvimento e build
- CSS puro (variáveis, `backdrop-filter`, animações e `color-mix`), sem biblioteca de UI
- API de arrastar e soltar do HTML5, Web Audio e `localStorage`

## Como rodar localmente

Pré-requisito: [Node.js](https://nodejs.org/) 18 ou superior.

```bash
# clonar o repositório
git clone https://github.com/WnDaniel9/TodoList.git
cd TodoList

# instalar as dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

> Se for publicar no GitHub Pages, confira o `base` no `vite.config.js`. Ele precisa ser o nome do repositório, por exemplo `base: "/TodoList/"`.

## Estrutura do projeto

```
src/
├── components/
│   ├── About/             # Aba "Sobre"
│   ├── Agenda/            # Lista agrupada por dia
│   ├── Background/        # Bolas de luz animadas do fundo
│   ├── Calendar/          # Calendário mensal
│   ├── CommandPalette/    # Paleta de comandos (Ctrl + K)
│   ├── Focus/             # Modo foco (Pomodoro)
│   ├── GlassFilter/       # Filtro SVG de refração do vidro
│   ├── Icon/              # Ícones em SVG
│   ├── Logo/              # Logo "wn"
│   ├── Projects/          # Cards por categoria
│   ├── Settings/          # Ajustes (tema, cor, dados, atalhos)
│   ├── Sidebar/           # Barra lateral
│   ├── Stats/             # Estatísticas
│   ├── TaskEditor/        # Formulário de criar e editar tarefas
│   ├── Tilt/              # Efeito de inclinação 3D
│   ├── Toast/             # Aviso com botão "Desfazer"
│   ├── Todo/              # Linha de tarefa
│   ├── TodoForm/          # Botão "Adicionar tarefa"
│   ├── Toolbar/           # Pesquisa, filtros e ordenação
│   └── Trash/             # Lixeira
├── constants/
│   └── categories.js      # Categorias, prioridades e cores de destaque
├── hooks/
│   └── useLocalStorage.js
├── utils/
│   ├── dates.js           # Datas e rótulos
│   └── parse.js           # Interpretação da adição rápida
├── App.jsx
├── App.css
└── main.jsx
```

## Dados e privacidade

Nada sai do seu navegador. As tarefas, a lixeira e as preferências ficam no `localStorage` do site. Em **Ajustes > Dados** é possível exportar um backup em JSON e importá-lo depois, inclusive em outro computador.

## Observações

- A refração do liquid glass usa um filtro SVG no `backdrop-filter`, que funciona no Chrome e no Edge. Nos demais navegadores o vidro usa apenas o desfoque.
- Arrastar para reordenar funciona em computadores. Em telas de toque, use a ordenação por data ou prioridade.

## Próximos passos

- [ ] Banco de dados e contas de usuário, para sincronizar entre dispositivos
- [ ] Tarefas recorrentes
- [ ] Lembretes e notificações
- [ ] Compartilhar listas com outras pessoas

## Autor

**Winicius Daniel**

- Portfólio: [danielwnsite.vercel.app](https://danielwnsite.vercel.app/)
- GitHub: [@WnDaniel9](https://github.com/WnDaniel9)

Se o projeto foi útil ou interessante para você, deixe uma estrela no repositório.

## Licença

Distribuído sob a licença MIT. Veja o arquivo `LICENSE` para mais informações.
