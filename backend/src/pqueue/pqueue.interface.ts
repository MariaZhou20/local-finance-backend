export interface TaskInfo {
  pqueueTasks: (() => Promise<any>)[];
  priority: number;
}
