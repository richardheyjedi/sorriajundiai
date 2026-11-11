# Sorria Jundiaí — landing page

Landing page em Next.js App Router + TypeScript + Tailwind CSS + GSAP/ScrollTrigger + Lenis.

## Executar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Antes de publicar

Edite `lib/config.ts`: WhatsApp oficial (DDI+DDD+número), serviços efetivamente oferecidos, link da ficha oficial do Google, Instagram confirmado, nome do responsável técnico e CRO. Confirme também a nota 4,7 e 210 avaliações. Atualmente o botão de agendamento é desativado até cadastrar o WhatsApp.

Substitua as imagens externas demonstrativas por fotografias autorizadas e reais da clínica; revise a política de privacidade e os requisitos publicitários do CFO/CRO. O projeto não inclui política de privacidade fictícia nem depoimentos inventados.

## Observações

As imagens demonstrativas são carregadas de Unsplash; para publicação, substitua-as por arquivos locais otimizados com `next/image`. O mapa incorporado depende do Google Maps. Revise o desempenho e acessibilidade com Lighthouse antes de colocar em produção.
