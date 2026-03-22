export type DecisionType = "TYPE_A" | "TYPE_B" | "TYPE_C" | "TYPE_D";

export interface Decision {
  id: string;
  name: string;
  type: DecisionType;
  subtype: string;
  reason: string;
  fullReason: string;
  subtypeExplanation: string;
  nextAction: string;
  department: string;
  priority: number;
}

export const TYPE_META: Record<
  DecisionType,
  { label: string; color: string; bg: string; border: string; dot: string; badge: string }
> = {
  TYPE_A: {
    label: "Ready",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    badge: "bg-emerald-100 text-emerald-800",
  },
  TYPE_B: {
    label: "Stable",
    color: "text-blue-700",
    bg: "bg-blue-50",
    border: "border-blue-200",
    dot: "bg-blue-500",
    badge: "bg-blue-100 text-blue-800",
  },
  TYPE_C: {
    label: "Action Needed",
    color: "text-red-700",
    bg: "bg-red-50",
    border: "border-red-200",
    dot: "bg-red-500",
    badge: "bg-red-100 text-red-800",
  },
  TYPE_D: {
    label: "Review",
    color: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-200",
    dot: "bg-slate-400",
    badge: "bg-slate-100 text-slate-700",
  },
};

export const DECISIONS: Decision[] = [
  {
    id: "D001",
    name: "Nguyen Van An",
    type: "TYPE_C",
    subtype: "Performance Gap",
    reason: "3 consecutive missed targets",
    fullReason:
      "Nguyen Van An has missed performance targets for three consecutive quarters. Output quality has declined 28% YoY. Team lead has flagged communication breakdown.",
    subtypeExplanation:
      "Performance Gap indicates a measurable divergence between expected and actual output. This requires structured intervention with documented benchmarks.",
    nextAction:
      "Schedule 1:1 with direct manager within 48 hours. Initiate Performance Improvement Plan template. Set 30-day checkpoint.",
    department: "Engineering",
    priority: 1,
  },
  {
    id: "D002",
    name: "Tran Thi Bich",
    type: "TYPE_A",
    subtype: "Promotion Ready",
    reason: "Exceeded KPIs for 2 cycles",
    fullReason:
      "Tran Thi Bich has consistently exceeded all assigned KPIs for two evaluation cycles. Peer reviews are outstanding. Leadership skills demonstrated in Q3 project.",
    subtypeExplanation:
      "Promotion Ready means the individual meets or exceeds all criteria for the next role tier. Immediate action can prevent retention risk.",
    nextAction:
      "Prepare promotion package for HR review. Confirm budget availability with Finance. Target announcement by end of month.",
    department: "Product",
    priority: 2,
  },
  {
    id: "D003",
    name: "Le Minh Duc",
    type: "TYPE_B",
    subtype: "Stable / Monitor",
    reason: "On track, minor skill gap",
    fullReason:
      "Le Minh Duc is performing within expected range. A minor gap in data analysis skills has been noted but is not yet impacting deliverables. Currently enrolled in upskilling program.",
    subtypeExplanation:
      "Stable / Monitor indicates no urgent action required, but ongoing observation is warranted to ensure trajectory remains positive.",
    nextAction:
      "Check in at next monthly review. Confirm upskilling program completion timeline. No escalation needed at this time.",
    department: "Data",
    priority: 5,
  },
  {
    id: "D004",
    name: "Pham Quoc Hung",
    type: "TYPE_C",
    subtype: "Attendance Risk",
    reason: "8 unplanned absences this quarter",
    fullReason:
      "Pham Quoc Hung has accumulated 8 unplanned absences in Q4, exceeding the threshold of 5. No medical documentation provided. Pattern suggests burnout or disengagement.",
    subtypeExplanation:
      "Attendance Risk is triggered when unplanned absence frequency exceeds policy thresholds and may indicate deeper engagement or wellbeing issues.",
    nextAction:
      "HR to conduct confidential welfare check. Review attendance policy with employee. Document all communications. Escalate to manager if no resolution in 7 days.",
    department: "Operations",
    priority: 1,
  },
  {
    id: "D005",
    name: "Hoang Thi Lan",
    type: "TYPE_D",
    subtype: "Pending Documentation",
    reason: "Contract renewal requires review",
    fullReason:
      "Hoang Thi Lan's contract is due for renewal in 45 days. Standard review cycle has not been initiated. No performance flags present.",
    subtypeExplanation:
      "Pending Documentation means a routine administrative action is overdue. Not urgent, but must be completed within the review window.",
    nextAction:
      "HR admin to initiate contract review workflow. Send reminder to direct manager. Target completion: 30 days before expiry.",
    department: "Finance",
    priority: 4,
  },
  {
    id: "D006",
    name: "Do Van Thanh",
    type: "TYPE_A",
    subtype: "Retention Priority",
    reason: "High performer, at market-risk",
    fullReason:
      "Do Van Thanh has been identified as a top-10% performer. Compensation benchmark review shows 18% below market rate. Retention risk elevated.",
    subtypeExplanation:
      "Retention Priority flags individuals whose departure would create significant operational or knowledge risk. Proactive compensation or role adjustment is warranted.",
    nextAction:
      "Compensation review with HR. Prepare retention offer. Consider expanded role scope. Present to leadership within 2 weeks.",
    department: "Engineering",
    priority: 2,
  },
  {
    id: "D007",
    name: "Nguyen Thi Mai",
    type: "TYPE_B",
    subtype: "Transition Phase",
    reason: "Recently onboarded, adapting",
    fullReason:
      "Nguyen Thi Mai joined 6 weeks ago and is progressing through the standard onboarding framework. Early indicators are positive but insufficient data for full evaluation.",
    subtypeExplanation:
      "Transition Phase applies to employees in the first 90 days or moving between roles. Decisions are deferred until baseline data is available.",
    nextAction:
      "Complete 60-day check-in survey. Assign onboarding buddy for remainder of period. Flag for full evaluation at day 90.",
    department: "Sales",
    priority: 6,
  },
  {
    id: "D008",
    name: "Bui Thi Hoa",
    type: "TYPE_D",
    subtype: "Policy Clarification",
    reason: "Expense claim outside policy",
    fullReason:
      "Bui Thi Hoa submitted an expense claim with two line items outside current policy guidelines. Amounts are minor but require formal clarification before approval.",
    subtypeExplanation:
      "Policy Clarification is a low-severity flag for cases requiring administrative review rather than performance intervention.",
    nextAction:
      "Finance to contact employee for supporting documentation. If explained satisfactorily, approve with annotation. Update expense policy FAQ if needed.",
    department: "Marketing",
    priority: 7,
  },
  {
    id: "D009",
    name: "Vo Thanh Nam",
    type: "TYPE_C",
    subtype: "Conflict Escalation",
    reason: "Interpersonal conflict reported",
    fullReason:
      "A formal conflict report has been filed between Vo Thanh Nam and one peer. Separate accounts collected. Impact on team morale flagged by two other team members.",
    subtypeExplanation:
      "Conflict Escalation requires structured mediation. Left unresolved, interpersonal conflicts create systemic team dysfunction.",
    nextAction:
      "HR to initiate mediation process within 72 hours. Keep both parties informed. Document all steps. Escalate to Director if not resolved in 14 days.",
    department: "Operations",
    priority: 1,
  },
  {
    id: "D010",
    name: "Dang Thi Thu",
    type: "TYPE_A",
    subtype: "Leadership Track",
    reason: "Nominated by 3 managers",
    fullReason:
      "Dang Thi Thu has been independently nominated for the leadership development program by three different department managers. Scores highly on cross-functional collaboration metrics.",
    subtypeExplanation:
      "Leadership Track indicates the individual has demonstrated multi-stakeholder recognition for leadership potential and is eligible for accelerated development.",
    nextAction:
      "Enroll in Q1 Leadership Development cohort. Assign executive sponsor. Schedule kickoff conversation within 2 weeks.",
    department: "HR",
    priority: 3,
  },
];
