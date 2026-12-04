# PWA_INSTALL_EXPERIENCE.md

## Adequação local do Pix Keno — White Label V2.1

A Central `/instalar` usa a marca, cores e ícones do próprio tenant. Os fluxos de Android e iPhone incluem instruções alternativas, detecção standalone e retorno ao launcher por navegação de documento. No launcher, o Splash nativo preserva suporte, redução de movimento e navegação única. O Clube VIP segue a configuração vigente e coordena o pedido de permissão e a sincronização com o temporizador.

O worker v3 valida e prepara CSS, JavaScript de mesma origem e o ícone de 512 px antes de substituir o último HTML offline válido. Após visitar apenas a Central, o primeiro acesso offline usa a URL exata do PNG em cache, sem o parâmetro `?dpl` aplicado às imagens online. Ao reconectar, o launcher consulta as configurações e navega uma vez. [Referência homologada do Prêmios ao Vivo](https://github.com/Leandroctr/app-premiosaovivo/pull/5)

O worker do PWA usa `/` e o OneSignal usa `/onesignal/`, com o App ID próprio e a URL histórica `/OneSignalSDKWorker.js` preservados. Os PNGs aprovados de 192, 512 e 32 px substituem os URLs históricos observados na apresentação. Novos URLs configurados pelo painel mantêm a precedência. A variante de 512 px usa `purpose: any`, pois a moldura dourada fica parcialmente fora da área segura maskable.

# PWA Install Experience

**Projeto:** app-big-pwa  
**Objetivo:** criar uma experiência white label para incentivar instalação do PWA.

---

## 1. Conceito

O recurso não deve ser tratado apenas como um modal.

Ele deve ser tratado como:

> **Experiência de Instalação do Aplicativo**

A ideia é aumentar a taxa de instalação do PWA com uma abordagem visual, personalizada e integrada à marca do cliente.

---

## 2. Plataformas Suportadas

- Android Chrome
- Android Edge
- Windows Chrome
- Windows Edge
- iPhone Safari
- iPad Safari

---

## 3. Comportamento Android / Windows

Fluxo:

1. usuário acessa o site;
2. sistema aguarda alguns segundos;
3. se `beforeinstallprompt` estiver disponível, exibe o modal;
4. usuário clica em instalar;
5. sistema chama o prompt nativo;
6. se instalado, salva estado local;
7. modal não aparece mais.

---

## 4. Comportamento iOS

No iOS não existe instalação automática via botão.

Fluxo:

1. usuário acessa pelo Safari;
2. sistema aguarda alguns segundos;
3. exibe modal com instruções;
4. orienta:
   - tocar em compartilhar;
   - tocar em “Adicionar à Tela de Início”;
   - abrir pelo ícone instalado;
   - ativar notificações quando disponível.

---

## 5. Regras de Exibição

O modal não deve aparecer se:

- app já está em modo standalone;
- usuário já instalou;
- usuário fechou há menos de 24h;
- navegador não suporta a experiência;
- configuração do admin estiver desativada.

Regras sugeridas:

- delay inicial: 10 segundos;
- repetição: 24 horas;
- fechamento manual: salvar timestamp;
- instalação concluída: salvar permanentemente.

---

## 6. Persistência Local

Chaves sugeridas no `localStorage`:

- `pwa_install_dismissed_at`
- `pwa_install_completed`
- `pwa_install_last_shown_at`
- `pwa_install_platform`

---

## 7. Campos Futuros no Admin

Adicionar no painel:

- ativar/desativar modal;
- delay para aparecer;
- intervalo para reaparecer;
- título Android/Windows;
- mensagem Android/Windows;
- CTA Android/Windows;
- título iOS;
- mensagem iOS;
- lista de benefícios;
- usar cores do tema;
- preview.

Campos futuros no banco:

```sql
install_modal_enabled boolean default false,
install_modal_delay_ms integer default 10000,
install_modal_repeat_hours integer default 24,
install_modal_title text,
install_modal_message text,
install_modal_cta_text text,
install_modal_ios_title text,
install_modal_ios_message text,
install_modal_benefits jsonb,
install_modal_use_theme_colors boolean default true
```

---

## 8. Design White Label

O modal deve usar:

- logo atual;
- nome do app;
- cor primária;
- cor secundária;
- cor de fundo;
- cor de contraste;
- ícone do app.

Evitar cores fixas.

A lógica visual deve adaptar contraste automaticamente para evitar texto ilegível.

---

## 9. Conteúdo Padrão

### Android / Windows

Título:

> Instale nosso aplicativo

Mensagem:

> Tenha acesso mais rápido, receba notificações importantes e aproveite uma experiência melhor.

Benefícios:

- Acesso com um toque
- Mais velocidade
- Notificações importantes
- Experiência de aplicativo

CTA:

> Instalar aplicativo

---

### iOS

Título:

> Instale no seu iPhone

Mensagem:

> Toque em compartilhar no Safari e selecione “Adicionar à Tela de Início”.

Benefícios:

- Acesso direto pela tela inicial
- Experiência mais rápida
- Notificações quando disponíveis
- Visual de aplicativo

CTA:

> Entendi

---

## 10. Eventos de Analytics

Registrar futuramente:

- `modal_shown`
- `modal_dismissed`
- `install_clicked`
- `install_completed`
- `ios_instructions_shown`
- `standalone_opened`
- `prompt_unavailable`

---

## 11. Riscos

- iOS não permite botão de instalação automática;
- prompt Android depende de critérios do navegador;
- Service Worker pode interferir;
- manifest precisa estar correto;
- ícones precisam ter boa qualidade;
- cache pode manter manifest antigo.

---

## 12. Ordem de Implementação Recomendada

1. Documentar o comportamento.
2. Adicionar campos no admin em ambiente seguro.
3. Criar componente visual sem ativar.
4. Criar detecção de plataforma.
5. Criar controle de localStorage.
6. Testar Android.
7. Testar Windows.
8. Testar iOS.
9. Ativar para um cliente teste.
10. Só depois ativar em produção.

## V2.2 — Splash piloto Pix Keno

O Splash usa a marca transparente e a composição nativa compartilhada pela abertura e pela prévia administrativa. O painel continua aceitando as configurações existentes. O HTML legado fica inerte e seus registros permanecem disponíveis. O logo de contingência é uma derivação proporcional de 800 × 800 px do original da landing. O logo atual que reutiliza o ícone de 512 px dá lugar a essa derivação no Splash. Um logo apropriado configurado posteriormente no painel tem precedência online.

A abertura aguarda uma configuração atual e um destino HTTPS válido. Cada reconexão invalida os dados da conexão anterior. O campo redirectDelayMs passou a definir o tempo de exibição do convite VIP, com janela efetiva de 4 a 20 segundos. O valor público observado de 8000 ms permanece intacto. A espera do SDK é limitada a 1,2 s antes da oferta. A janela do convite só corre enquanto a oferta estiver visível. Quem já se inscreveu, negou, dispensou ou está com notificações desabilitadas segue assim que o fluxo permite.

A ativação por clique aguarda até 45 s pela decisão nativa e até mais 8 s pelo ID ativo e pela confirmação da API. Um evento do SDK, isoladamente, não conclui a abertura nem confirma a inscrição. Se a tentativa não confirmar, a contingência oferece Abrir agora e a abertura automática pode prosseguir após 3 s. Um erro de configuração oferece Tentar novamente. A animação CSS independe da navegação.

O worker principal v3 continua com os mesmos escopos, filtros e CSP. A logo local entra na preparação validada de /pwa-offline e usa a mesma URL exata quando offline. O cache mantém o último fallback válido se faltarem recursos do novo build. A atualização chega pelo ciclo normal do worker. O manifest, o ícone de instalação e o worker OneSignal permanecem com as referências existentes.

Em caso de regressão após uma futura publicação, selecionar o deployment elegível do Pix Keno no SHA oficial 16ed40d56d4d100ae35d2aecb041423e7181ff0e. Conferir configuração de identidade e domínio, preservar inscrições e medir a reversão no mesmo perfil online e offline. Antes da homologação física, usar os ensaios locais como evidência técnica preliminar.

### V2.2 — Etapa 2.1 — Transição offline do Pix Keno

Durante a transição, o worker anterior pode receber e guardar o HTML novo enquanto ainda controla o navegador. O Splash tenta a URL exata do logotipo premium. Se a imagem falhar, usa a URL exata do ícone local de 512 px, que já faz parte da preparação offline anterior. Um logotipo administrativo válido continua com precedência online.

O novo worker prepara o HTML e suas dependências em `pix-keno-offline-v4`. O cache fica fora do prefixo que o worker anterior limpa ao ativar. Os caches anteriores permanecem disponíveis para documentos abertos e para rollback. Se um recurso essencial falhar durante uma atualização, a instalação do novo worker é interrompida e o controlador atual permanece ativo. A preparação mantém as mesmas validações de URL, conteúdo, CSP e política de cache.

O teste de transição mantém deliberadamente o worker anterior no controle enquanto seu cache recebe o HTML novo e simula a perda da conexão antes da troca. Depois verifica a instalação incompleta, a ativação do novo worker, o perfil novo, a recuperação de um cache misto e a reversão, sempre sem limpar o perfil.

## White Label V2.3

A candidata usa a arquitetura integrada da base df31c62b0351015f5f4855b4ef921475df908a81. A identidade visual é separada dos settings que habilitam a navegação comercial. O Splash usa contingência local e o manifest preserva a identidade de instalação. O worker v5 usa pix-keno-offline-v5 e preserva o namespace de rollback pix-keno-offline-v4. Os escopos de OneSignal seguem o deployment atual. A homologação neste Preview contempla apenas a sua própria origem.
