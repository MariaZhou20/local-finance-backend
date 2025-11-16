export interface CreatJobBudgetCenterRequest {
  name: string; // folderName
  type: 2; // 项目
  budget_cycle: 1;
  total_quota: number; // 0 表示不限额
  out_budget_id?: string; // jobCode
  leader_id?: string;
  member_used: 1;
  start_date?: string;
  expiry_date?: string;
}

export interface CreateJobBudgetCenterResponse {
  errno: number; // 非0则失败
  errmsg: string; // SUSSESS
  data: {
    id: string;
  };
}

export interface updateJobBudgetCenterRequest {
  id: string;
  name?: string; // folderName
  type?: number;
  leader_id?: string;
  expiry_date?: string;
}

export interface updateJobBudgetCenterResponse {
  errno: number;
  errmsg: string;
  // data: null;
}

export interface getJobBudgetCenterRequest {
  id?: string;
  name?: string;
  type?: number; // 1 表示部门 2 表示项目
  out_budget_id?: string; // jobCode
  offset: number;
  length: number;
}
