import { BUILD_STEPS, COMPLETION, type StepState } from "../content";
import { BuildSteps } from "../Processing/BuildSteps";
import { AssistantMessage, CodeBlock, CompletionNotice, FileCard, ThinkingIndicator, UserMessage, type CodeToken } from "../Message/Messages";
import { ProjectCard } from "../Message/ProjectCard";

const CODE: CodeToken[][] = [
  [["c", "// módulos principais da plataforma"]],
  [["k", "export const "], ["t", "plataforma"], ["p", " = "], ["f", "definirProjeto"], ["p", "({"]],
  [["p", "  nome: "], ["s", "\"Prumo\""], ["p", ","]],
  [["p", "  modulos: ["], ["s", "\"painel\""], ["p", ", "], ["s", "\"projetos\""], ["p", ", "], ["s", "\"equipe\""], ["p", ", "], ["s", "\"relatorios\""], ["p", "],"]],
  [["p", "  prioridades: "], ["f", "ordenarPor"], ["p", "("], ["s", "\"impacto\""], ["p", ", "], ["s", "\"prazo\""], ["p", "),"]],
  [["p", "  previsoes: { entregas: "], ["k", "true"], ["p", ", carga: "], ["k", "true"], ["p", " },"]],
  [["p", "});"]],
];

const FILES = [
  { name: "arquitetura.md", meta: "Documento · 6 módulos", kind: "doc" as const },
  { name: "painel.tsx", meta: "Interface · 412 linhas", kind: "code" as const },
  { name: "componentes/", meta: "42 componentes", kind: "code" as const },
  { name: "integracoes.ts", meta: "Serviços · 5 conexões", kind: "code" as const },
];

type ConversationScreenProps = {
  prompt: string;
  /** quantas etapas já foram concluídas (0–6); undefined enquanto ainda pensa */
  stepsDone?: number;
  onOpenPreview?: () => void;
};

/** Conversa: pedido do usuário, etapas de construção e entrega do projeto. */
export function ConversationScreen({ prompt, stepsDone, onOpenPreview }: ConversationScreenProps) {
  const thinking = stepsDone === undefined;
  const done = stepsDone !== undefined && stepsDone >= BUILD_STEPS.length;
  const steps = BUILD_STEPS.map((label, i): { label: string; state: StepState } => ({
    label,
    state: stepsDone === undefined ? "pending" : i < stepsDone ? "done" : i === stepsDone ? "active" : "pending",
  }));

  return (
    <div className="si-thread">
      <UserMessage>{prompt}</UserMessage>
      <AssistantMessage meta="Syntropic Pro">
        {thinking ? (
          <ThinkingIndicator />
        ) : (
          <>
            <p>Vou estruturar a plataforma em seis etapas: arquitetura, estrutura, interface, componentes, integrações e revisão. Acompanhe o progresso abaixo.</p>
            <BuildSteps steps={steps} live />
            {done && (
              <>
                <p>A base da plataforma está pronta. Organizei a arquitetura em módulos independentes, com um painel central de indicadores e prioridades calculadas por impacto e prazo.</p>
                <div className="si-files">
                  {FILES.map((f) => <FileCard key={f.name} {...f} />)}
                </div>
                <CodeBlock filename="plataforma.ts" language="TypeScript" lines={CODE} />
                <ProjectCard onOpen={onOpenPreview} />
                <CompletionNotice title={COMPLETION.title} subtitle={COMPLETION.subtitle} />
              </>
            )}
          </>
        )}
      </AssistantMessage>
    </div>
  );
}
