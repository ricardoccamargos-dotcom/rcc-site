export default function Page() {
  const logoSrc =
    "data:image/jpeg;base64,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";

  const services = [
    {
      title: "Diagnóstico técnico do caso",
      description:
        "Leitura estratégica da decisão, identificação do ponto de inconformismo, delimitação da controvérsia e enquadramento inicial da via recursal.",
    },
    {
      title: "Parecer estratégico recursal",
      description:
        "Definição da melhor via, exame de viabilidade, indicação de alternativas, riscos materiais, processuais e probatórios, e recomendação de diligências.",
    },
    {
      title: "Arquitetura de teses",
      description:
        "Estruturação da tese principal e das teses subsidiárias, antecipação de objeções e organização argumentativa orientada à utilidade prática do recurso.",
    },
    {
      title: "Minutas recursais",
      description:
        "Desenvolvimento de minutas e roteiros operacionais prontos para execução, com lógica jurídica clara e base adequada para revisão profissional.",
    },
  ];

  const deliverables = [
    "Enquadramento do problema recursal",
    "Indicação da via mais adequada",
    "Tese principal e teses subsidiárias",
    "Mapeamento de riscos e fragilidades",
    "Diligências recomendadas",
    "Roteiro operacional para execução",
    "Minuta-base recursal",
    "Estrutura técnica pronta para revisão humana",
  ];

  const workflow = [
    {
      step: "01",
      title: "Entrada qualificada do caso",
      description:
        "Recebimento da decisão, contexto fático, objetivo processual e informações relevantes para delimitação do cenário recursal.",
    },
    {
      step: "02",
      title: "Diagnóstico e definição de via",
      description:
        "Análise da decisão impugnada, utilidade do recurso, plausibilidade técnica e adequação da estratégia principal e subsidiária.",
    },
    {
      step: "03",
      title: "Parecer estratégico",
      description:
        "Organização das teses, apontamento dos riscos, objeções previsíveis, reforços argumentativos e diligências necessárias.",
    },
    {
      step: "04",
      title: "Roteiro e minuta operacional",
      description:
        "Entrega da arquitetura final de execução com minuta-base recursal, pronta para aperfeiçoamento e revisão profissional.",
    },
  ];

  const faq = [
    {
      q: "A inteligência substitui o advogado?",
      a: "Não. A proposta é fornecer diagnóstico, parecer estratégico, organização argumentativa e minuta-base, sempre em lógica de apoio técnico e com revisão humana como etapa essencial.",
    },
    {
      q: "O foco é apenas redação de peças?",
      a: "Não. O núcleo do serviço está na definição da melhor via, na estruturação estratégica das teses, no apontamento de riscos e na orientação operacional da execução.",
    },
    {
      q: "A solução poderá futuramente operar por API?",
      a: "Sim. O projeto foi concebido para evolução posterior com integração por API, permitindo incorporar a inteligência ao site, a portal próprio ou a fluxos internos.",
    },
    {
      q: "A minuta vem pronta para protocolo?",
      a: "A entrega pode produzir uma minuta-base robusta, mas a revisão técnica final, a adequação ao caso concreto e a responsabilidade profissional permanecem com o operador jurídico.",
    },
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black shadow-lg shadow-black/30">
              <img src={logoSrc} alt="Logo RCC" className="h-9 w-9 object-contain" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white/80">
                RCC
              </p>
              <p className="text-xs text-white/45">Inteligência Jurídica Avançada</p>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-white/65 md:flex">
            <a href="#solucao" className="transition hover:text-white">
              Solução
            </a>
            <a href="#metodologia" className="transition hover:text-white">
              Metodologia
            </a>
            <a href="#entregas" className="transition hover:text-white">
              Entregáveis
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://chatgpt.com/g/g-69a6d2b271c481919491efdd14b92b8a-parecer-estrategico-nucleo-recursal"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/80 transition hover:bg-white/5 sm:inline-flex"
            >
              Ver projeto
            </a>
            <a
              href="#contato"
              className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
            >
              Solicitar demonstração
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_35%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:px-8 lg:py-28">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/65">
              Diagnóstico, parecer estratégico e minutas recursais
            </div>

            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Inteligência jurídica avançada para estratégia recursal
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
              Estrutura digital concebida para oferecer diagnóstico técnico,
              parecer estratégico para recursos e peças recursais, definição da
              melhor via, organização de teses principais e subsidiárias,
              mapeamento de riscos e diligências, e desenvolvimento de minutas
              operacionais prontas para execução.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contato"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
              >
                Solicitar demonstração
              </a>
              <a
                href="#metodologia"
                className="rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
              >
                Conhecer a metodologia
              </a>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <div className="text-sm uppercase tracking-[0.18em] text-white/40">
                  Foco
                </div>
                <div className="mt-2 text-lg font-semibold">Atuação recursal</div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <div className="text-sm uppercase tracking-[0.18em] text-white/40">
                  Entrega
                </div>
                <div className="mt-2 text-lg font-semibold">Teses e riscos</div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <div className="text-sm uppercase tracking-[0.18em] text-white/40">
                  Saída
                </div>
                <div className="mt-2 text-lg font-semibold">Minuta operacional</div>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/30 backdrop-blur-md">
              <div className="rounded-[1.75rem] border border-white/10 bg-black p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-neutral-950">
                      <img src={logoSrc} alt="Marca RCC" className="h-8 w-8 object-contain" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.18em] text-white/45">
                        Projeto
                      </div>
                      <div className="text-lg font-semibold text-white">
                        Parecer Estratégico — Núcleo Recursal
                      </div>
                    </div>
                  </div>
                  <div className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-white/50">
                    GPT
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-7">
                  <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-white/80">
                    <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-white/40">
                      Entrada
                    </div>
                    O caso comporta apelação, agravo interno ou outra via mais
                    eficiente? Quais teses devem ser priorizadas e quais riscos
                    processuais precisam ser controlados?
                  </div>

                  <div className="rounded-3xl bg-white p-4 text-neutral-950">
                    <div className="mb-2 text-[11px] uppercase tracking-[0.18em] text-neutral-400">
                      Saída estratégica
                    </div>
                    Exame da via adequada, estruturação da tese principal e das
                    subsidiárias, indicação de fragilidades, diligências
                    necessárias e roteiro base para desenvolvimento da minuta
                    recursal.
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl border border-white/10 p-4 text-white/80">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                        Função
                      </div>
                      <div className="mt-2 font-medium">Diagnóstico e parecer</div>
                    </div>
                    <div className="rounded-3xl border border-white/10 p-4 text-white/80">
                      <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                        Função
                      </div>
                      <div className="mt-2 font-medium">Minutas recursais</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solucao" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
            O que a inteligência faz
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Não apenas redige. Diagnostica, estrutura e orienta a execução
            recursal.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {services.map((item) => (
            <div
              key={item.title}
              className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition hover:-translate-y-1 hover:bg-white/[0.05]"
            >
              <div className="mb-5 h-12 w-12 rounded-2xl border border-white/10 bg-white/5" />
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-white/65">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="metodologia" className="border-y border-white/10 bg-white/[0.03] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
              Metodologia
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Fluxo concebido para transformar caso concreto em estratégia e peça
              executável
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {workflow.map((item) => (
              <div
                key={item.step}
                className="rounded-[2rem] border border-white/10 bg-black/20 p-8"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/35">
                  Etapa {item.step}
                </div>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-white/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="entregas" className="bg-white text-neutral-950">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-neutral-500">
              Entregáveis
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Saída estruturada para análise, decisão e execução profissional
            </h2>
            <p className="mt-6 text-lg leading-8 text-neutral-600">
              A utilidade do serviço não se limita à velocidade de redação. O
              núcleo está na consistência do enquadramento jurídico, na coerência
              argumentativa e na preparação operacional do recurso.
            </p>
          </div>

          <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 shadow-sm">
            <div className="grid gap-4">
              {deliverables.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-neutral-700"
                >
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-neutral-950" />
                  <span className="leading-7">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-5xl px-6 py-20 lg:px-8">
        <div className="text-center">
          <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/45">
            Perguntas frequentes
          </div>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Objeções iniciais tratadas com clareza institucional
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faq.map((item) => (
            <div
              key={item.q}
              className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {item.q}
              </h3>
              <p className="mt-3 text-base leading-7 text-white/65">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="px-6 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] px-8 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-white/40">
              Próximo passo
            </div>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">
              Template institucional pronto para validação inicial na Vercel
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
              Esta versão posiciona a proposta de valor, comunica sofisticação
              técnica e prepara a evolução futura para integração do agente por
              API.
            </p>
          </div>

          <div className="mt-8 flex gap-3 lg:mt-0">
            <a
              href="mailto:contato@exemplo.com"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-950 transition hover:opacity-90"
            >
              Solicitar apresentação
            </a>
            <a
              href="https://chatgpt.com/g/g-69a6d2b271c481919491efdd14b92b8a-parecer-estrategico-nucleo-recursal"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 bg-transparent px-6 py-3 text-sm font-medium text-white transition hover:bg-white/5"
            >
              Ver o projeto do agente
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-white/45 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black">
              <img src={logoSrc} alt="Logo RCC" className="h-8 w-8 object-contain" />
            </div>
            <div>
              <div className="font-semibold uppercase tracking-[0.2em] text-white/80">
                RCC
              </div>
              <div className="mt-1">
                Template institucional para inteligência jurídica avançada com foco recursal.
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <a href="#" className="hover:text-white">
              Termos
            </a>
            <a href="#" className="hover:text-white">
              Privacidade
            </a>
            <a href="#contato" className="hover:text-white">
              Contato
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}