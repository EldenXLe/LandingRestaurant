# Landing Page: Restaurante

Modelo de landing page para restaurantes, com cardápio em destaque, galeria, depoimentos, localização e contato, pronto para ser adaptado a outros estabelecimentos.

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)

**Demo:** [modelo-restaurantes.vercel.app](https://modelo-restaurantes.vercel.app)

| Desktop | Mobile |
|---|---|
| ![Versão desktop](docs/desktop.png) | ![Versão mobile](docs/mobile.png) |

## Funcionalidades

- Seções de cabeçalho, apresentação, destaques do cardápio, benefícios, galeria, depoimentos, sobre e contato.
- **Pedido direto pelo prato:** cada item em destaque tem preço e botão que abre o WhatsApp com o pedido já escrito.
- Contato com link para o WhatsApp e mapa do Google Maps incorporado, além de link para abrir a rota.
- **Conteúdo centralizado em `src/data/site.js`** (nome, endereço, telefone e pratos), separado dos componentes de layout.
- Layout responsivo.

## Tecnologias

React 19 · Vite · Tailwind CSS 4

## Estrutura

```
src/
├── sections/     # Header, Hero, Highlights, Benefits, Gallery, Testimonials, About, Contact, Footer
├── data/site.js  # Conteúdo do restaurante
└── utils/        # Links do WhatsApp e do Google Maps
```

## Como executar

Pré-requisito: Node.js 20+.

```bash
git clone https://github.com/EldenXLe/LandingRestaurant.git
cd LandingRestaurant
npm install
npm run dev
```

Acesse `http://localhost:5173`. Para gerar o build de produção, use `npm run build`.
