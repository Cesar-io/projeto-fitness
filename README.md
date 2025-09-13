# FitStrong - Website de Musculação

Um website educacional completo sobre musculação desenvolvido em React.js, oferecendo treinos personalizados, orientações técnicas e uma experiência moderna e intuitiva.

## 🚀 Características

- **Interface Moderna**: Design responsivo e intuitivo com animações suaves
- **Biblioteca de Treinos**: Mais de 9 treinos categorizados por nível e tipo
- **Sistema de Filtros**: Busca e filtragem avançada de treinos
- **Modais Interativos**: Detalhes completos dos treinos com exercícios e instruções
- **Responsivo**: Otimizado para desktop, tablet e mobile
- **Performance**: Construído com Vite para carregamento rápido

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **React Router DOM** - Navegação entre páginas
- **Vite** - Build tool moderna e rápida
- **Lucide React** - Ícones modernos
- **CSS3** - Estilização avançada com variáveis CSS
- **JavaScript ES6+** - Funcionalidades modernas

## 📁 Estrutura do Projeto

```
musculacao-site/
├── public/
│   └── index.html
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── Modal/
│   │   └── WorkoutModal/
│   ├── pages/              # Páginas da aplicação
│   │   ├── Home/
│   │   ├── Sobre/
│   │   ├── Treinos/
│   │   └── Contato/
│   ├── styles/             # Estilos globais
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Funcionalidades

### Páginas Principais
- **Home**: Apresentação do site, estatísticas e treinos em destaque
- **Sobre**: História, valores e equipe do FitStrong
- **Treinos**: Biblioteca completa com sistema de busca e filtros
- **Contato**: Formulário de contato e FAQ

### Componentes Interativos
- **Cards de Treino**: Exibem informações dos treinos com hover effects
- **Modal de Detalhes**: Mostra exercícios completos, séries e dicas
- **Sistema de Filtros**: Por categoria, dificuldade e busca textual
- **Navegação Responsiva**: Menu mobile com animações

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/musculacao-site.git
cd musculacao-site
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

4. Abra o navegador em `http://localhost:3000`

### Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 📱 Responsividade

O site é totalmente responsivo e otimizado para:
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: até 767px

## 🎨 Design System

### Cores Principais
- **Primary**: #ff6b35 (Laranja vibrante)
- **Secondary**: #2c3e50 (Azul escuro)
- **Accent**: #3498db (Azul claro)

### Tipografia
- **Fonte**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700

### Componentes
- Botões com 4 variantes (primary, secondary, outline, ghost)
- Cards com hover effects e animações
- Modais com backdrop blur
- Formulários com validação visual

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa o linter

## 📈 Próximas Funcionalidades

- [ ] Sistema de usuários e login
- [ ] Tracking de progresso
- [ ] Calculadora de IMC
- [ ] Blog com artigos
- [ ] Integração com APIs de nutrição
- [ ] App mobile com React Native

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ por [Seu Nome]

## 📞 Contato

- Email: contato@fitstrong.com
- LinkedIn: [Seu LinkedIn]
- GitHub: [Seu GitHub]

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório!
