# Barra Nobre | Página de vendas
Página estática em espanhol. Não precisa de npm, servidor próprio ou build.

## Subir no GitHub
1. Extraia o ZIP. Suba os **arquivos extraídos**, não o ZIP, na raiz do repositório. Mantenha `index.html`, `barra-checkouts.js`, as mídias e `.nojekyll` juntos.
2. Para usar o GitHub Pages, em **Settings → Pages**, escolha **Deploy from a branch**. Selecione a branch usada (geralmente `main`) e **/(root)**. Clique em **Save**.
3. Abra a URL fornecida pelo GitHub e teste os dois botões de compra sem enviar um pagamento.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## O que está conectado
- Básico: US$ 9. Completo: US$ 19,99. Os destinos Hotmart estão em `barra-checkouts.js`.
- O botão flutuante leva ao espaço entre os dois planos; os botões dos planos levam aos respectivos checkouts.
- Pixel da Meta e os dois scripts UTMify restaurados do código original, sem mudança no identificador do Pixel. Os testes locais foram feitos sem enviar eventos, não validam atribuição ou compra no painel. A medição do checkout depende também da configuração de cada produto na Hotmart.
- O rodapé aponta para os endereços do domínio original (`barraspremium.gemasdigitales.com`). O ZIP não contém os documentos externos. Confira os quatro destinos do rodapé antes de usar a página em campanhas.
- Os metadados canonical, og:url e og:image mantêm o domínio original. Se a URL definitiva mudar, atualize esses três endereços em `index.html`.
- Nada foi publicado ou alterado no GitHub.
