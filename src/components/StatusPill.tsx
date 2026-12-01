import type { StageState } from "../types";

const STATE_ICONS: Record<StageState, string> = {
  succeeded: "✔",
  failed: "✖",
  running: "●",
  pending: "○",
  skipped: "⤼",
  canceled: "⊘",
  partial: "!",
};

interface StatusPillProps {
  label: string;
  state: StageState;
  /** Where the pill leads. Approving itself also happens in Azure DevOps. */
  url: string;
  /** The stage is waiting for an approval. Shown in blue with a clock. */
  awaitingApproval?: boolean;
}

export function StatusPill({ label, state, url, awaitingApproval }: StatusPillProps) {
  const icon = awaitingApproval ? "◔" : STATE_ICONS[state];
  const stateClass = awaitingApproval ? "awaiting-approval" : `status-${state}`;
  const isRunning = state === "running" && !awaitingApproval;
  const iconElement = isRunning ? (
    <span className="spinner" role="img" aria-label="running" />
  ) : (
    <span className="status-icon">{icon}</span>
  );
  const title = awaitingApproval
    ? "Waiting for approval - open the run in Azure DevOps to approve"
    : "Open the stage log in Azure DevOps";

  return (
    <a className={`status-pill ${stateClass}`} href={url} target="_top" title={title}>
      {iconElement}
      {label}
    </a>
  );
}

export { STATE_ICONS };
