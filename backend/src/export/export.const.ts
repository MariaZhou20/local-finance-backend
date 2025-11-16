export const CELL_ADDRESS = {
  JobFeeSummary: {
    START_DATE: "B2",
    END_DATE: "B3",
    START_ROW: 7,
    JOB_CODE_COL: "A",
    EL_REF_CODE_COL: "B",
    ENGAGEMENT_PARTY_COL: "C",
    DESCRIPTION_COL: "D",
    MIC_COL: "E",
    FEE_COL: "F",
    CURRENCY_COL: "G",
    EXCHANGE_RATE_COL: "H",
    HKD_FEE_COL: "I",
    HKD_COST_COL: "J",
    MARGIN_COL: "K",
  },
  HoursSummary: {
    START_DATE: "B2",
    END_DATE: "B3",
    START_ROW: 8,
    JOB_CODE_COL: "A",
    EL_REF_CODE_COL: "B",
    ENGAGEMENT_PARTY_COL: "C",
    DESCRIPTION_COL: "D",
    MIC_COL: "E",
    HKD_COST_COL: "F",
    STAFF_START_COL: "G",
    STAFF_CODE_ROW: 4,
    STAFF_NAME_ROW: 5,
    STAFF_POSITION_ROW: 6,
    STAFF_HOURLY_RATE_ROW: 7,
  },
  HourlyRate: {
    STAFF_CODE_COL: "A",
    STAFF_NAME_COL: "B",
    TITLE_COL: "C",
    HOURLY_RATE_COL: "D",
    START_ROW: 2,
  },
};

export enum ExportExcelCellValue {
  notApplicable = "#N/A",
  dividedByZero = "#DIV/0!",
  numberFormula = `_-"$"* #,##0.00_-;-"$"* #,##0.00_-;_-"$"* "-"??_-;_-@_-`,
}

export enum WorkSheetName {
  jobFeeSummary = "Job Fee Summary",
  hoursSummary = "Hours Summary",
  hourlyRate = "Hourly Rate",
}

export const CELL_FORMATTING = {
  Font: {
    name: "Segoe UI",
    size: 10,
  },
  Color: {
    fontFrontGround: "DDEBF7",
  },
};

export enum ExportErrorMessage {
  noUsers = "No Users",
  noFinalJobs = "No Final Jobs",
  noUserTasks = "Can not find user tasks",
  noPermission = "No Permission",
}

export enum PurposeType {
  circular = "Circular Purpose",
  financialReport = "Financial Reporting",
  internalReference = "Internal Reference",
}
