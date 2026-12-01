/** The few timeline fields needed to pick a job, independent of which API produced them. */
export interface TimelineJobCandidate {
  id: string;
  parentId?: string;
  type: string;
  order: number;
  isInProgress: boolean;
  hasFailed: boolean;
}

function findChildrenInOrder(
  records: TimelineJobCandidate[],
  parentId: string,
  type: string,
): TimelineJobCandidate[] {
  const children = records.filter((record) => record.type === type && record.parentId === parentId);
  children.sort((first, second) => first.order - second.order);
  return children;
}

/**
 * In a build timeline a job looks like:
 *   Stage -> Phase -> Job
 * The most interesting job is the one running now, then a failed one, then the first one.
 */
function findJobToShow(
  records: TimelineJobCandidate[],
  stageId: string,
): TimelineJobCandidate | undefined {
  const phases = findChildrenInOrder(records, stageId, "Phase");
  const jobs = phases.flatMap((phase) => findChildrenInOrder(records, phase.id, "Job"));
  const runningJob = jobs.find((job) => job.isInProgress);
  const failedJob = jobs.find((job) => job.hasFailed);
  return runningJob ?? failedJob ?? jobs[0];
}

/** Link to the log of a stage. A stage without jobs yet opens the log view of the run. */
export function buildStageLogUrl(
  runWebUrl: string,
  records: TimelineJobCandidate[],
  stageId: string,
): string {
  const job = findJobToShow(records, stageId);
  const selection = job ? `j=${job.id}` : `s=${stageId}`;
  return `${runWebUrl}&view=logs&${selection}`;
}
