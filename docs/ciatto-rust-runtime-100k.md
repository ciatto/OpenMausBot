# Motor AgentBot em Rust: 100 mil agentes ativos

**Meta:** reduzir RAM, CPU, uso de disco e tamanho do artefato do motor. Sustentar 100 mil agentes com trabalho simultâneo e contínuo no cluster, não só cadastrados ou ociosos. Declarar separadamente quantos executam localmente, esperam um serviço externo e aguardam na fila. A capacidade ainda não foi demonstrada.

## Primeiro recorte

1. Implementar um executor Rust opt-in no fork atual, integrado ao ciclo de iniciar, suspender, retomar e cancelar tarefas. Preservar os contratos do servidor TypeScript, a UI, os provedores, as autorizações e o caminho de retorno. Pontos de entrada: `server/index.ts`, `server/contracts.ts` e `server/host/resume-check.ts`.
2. Compartilhar executores por nó, sem processo dedicado por agente. Limitar trabalho por recurso e organização. Liberar a vaga enquanto a tarefa espera modelo, ferramenta ou aprovação.
3. Persistir marcos e mudanças de estado para retomar, sem copiar o histórico inteiro a cada etapa. Evitar efeitos duplicados: usar idempotência quando suportada e reconciliar operações de resultado incerto antes de repetir.
4. Escalar horizontalmente conforme a fila e o custo real por tarefa. Manter responsabilidades separadas: AgentBot executa; Plugável fornece acesso a modelos e ferramentas.

## Entrega

Começar a implementação sem exigir benchmark exploratório. Antes de declarar capacidade ou trocar o padrão, verificar em carga sustentada RAM por tarefa ativa, CPU por conclusão, bytes gravados e retidos, tamanho do artefato, vazão, latência da fila e recuperação após queda de um executor. Não verificar contra dados reais ou produção. Sem GitHub Actions.
