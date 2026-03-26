# Infinite Scroll Feed

Teste prático para vaga de Front-end — aplicação de feed com paginação infinita baseada em cursores, desenvolvida em Next.js 16.

## Tecnologias

- **Next.js 16**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Funcionalidades

- Paginação infinita baseada em ponteiros (cursor-based pagination)
- Modal de detalhe do post ao clicar no card
- Botão "Sobre" que abre modal informativo
- Layout mobile-first responsivo
- Tratamento de erro

**Cursor-based pagination**

**API Route como proxy**
A rota `/api/posts` age como proxy para o JSONPlaceholder.
