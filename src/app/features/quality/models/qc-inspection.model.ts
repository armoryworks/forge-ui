import { QcInspectionResult } from './qc-inspection-result.model';

export interface QcInspection {
  id: number;
  jobId: number | null;
  jobNumber: string | null;
  partId?: number | null;
  partNumber?: string | null;
  productionRunId: number | null;
  templateId: number | null;
  templateName: string | null;
  inspectorId: number;
  inspectorName: string;
  lotNumber: string | null;
  status: string;
  notes: string | null;
  completedAt: Date | null;
  results: QcInspectionResult[];
  createdAt: Date;
}
