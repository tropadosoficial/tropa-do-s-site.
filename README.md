# TROPA DO S — POOL PARTY

Site estático responsivo, em português, com identidade visual preto/vermelho/roxo.

## Visualizar localmente
Abra `index.html` no navegador. Para testar como site, você também pode iniciar um servidor local na pasta:
```bash
python -m http.server 8000
```
Depois acesse `http://localhost:8000`.

## Atualizar informações
Edite `config.js`:
- `eventDate`: data ISO com fuso, por exemplo `2027-01-20T14:00:00-03:00`
- `symplaUrl`: link público do evento na Sympla
- `instagramEvent`, `instagramBrand`: URLs completas dos perfis
- `whatsappNumber`: número com DDI e DDD, somente dígitos
- `info`: data, endereço, regras etc.

Enquanto `symplaUrl` estiver vazio, os botões ficam como “Ingressos em breve”. Enquanto `eventDate` estiver vazio, aparece “Data em breve”. Não cadastre informações até estarem confirmadas pela organização.

## Galeria
Os espaços da galeria estão preparados como placeholders. Para inserir fotos nesta primeira versão, substitua os blocos de placeholder no `index.html` e coloque os arquivos em `assets/images/`. O CMS está preparado para organizar novos registros de galeria.

## Publicação
Este pacote ainda não está hospedado e não tem domínio. Para publicar, envie os arquivos para um repositório GitHub e conecte-o a uma hospedagem estática, como Netlify ou Vercel. Configure domínio/HTTPS no provedor.

## Área administrativa (CMS)
Existe uma estrutura inicial do Decap CMS em `/admin` e `admin/config.yml`. Para ativar edição pelo navegador:
1. Crie um repositório GitHub para o projeto e envie os arquivos.
2. Configure o provedor de hospedagem com autenticação OAuth/Git Gateway compatível com Decap CMS.
3. Substitua os valores de exemplo em `admin/config.yml` (`repo`, `base_url`, `site_url`).
4. Configure o fluxo de autenticação no provedor e teste o acesso a `/admin/`.
5. Conecte o conteúdo editado pelo CMS ao site. Nesta entrega, o site lê as configurações públicas de `config.js`; o CMS está como base de administração e precisa dessa conexão final antes de atualizar o site automaticamente.

## Integrações
- Sympla: link externo oficial; sem pagamento próprio ou QR Code próprio.
- WhatsApp e Instagram: links ficam inativos até serem configurados.
- Privacidade: página inicial de aviso; revise o texto conforme as ferramentas reais utilizadas.
