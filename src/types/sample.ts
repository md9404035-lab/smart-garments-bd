export type SampleStatus =
  | 'Cutting'
  | 'Printing'
  | 'Embroidery'
  | 'Sewing'
  | 'Wash'
  | 'Finishing'
  | 'QC'
  | 'Ready'
  | 'Delivered'
  | 'Rejected';

export type SampleType = 
  | 'Proto Sample' 
  | 'Fit Sample' 
  | 'Size Set' 
  | 'Salesman Sample' 
  | 'PP Sample' 
  | 'Photo Sample' 
  | 'GPT / Wash';

export type TargetMarket = 'USA' | 'Europe' | 'Japan' | 'UK' | 'Australia' | 'Middle East';

export type GarmentCategory = 
  | 'T-Shirt' 
  | 'Polo Shirt' 
  | 'Hoodie / Sweatshirt' 
  | 'Shirt (Woven)' 
  | 'Denim / Pants' 
  | 'Jacket / Outerwear' 
  | 'Activewear' 
  | 'Kids Wear';

export interface POMItem {
  id: string;
  name: string;
  bnName?: string;
  specVal: number;
  unit: 'cm' | 'inch';
  tolerance: number;
  actualVal?: number;
  deviation?: number;
  status?: 'Pass' | 'Fail' | 'Warning' | 'Pending';
}

export interface SampleAttachment {
  id: string;
  name: string;
  mime: string;
  size: number;
  dataUrl?: string;
  copiedText?: string;
  addedAt: string;
  addedBy?: string;
}

export interface Sample {
  id: string;
  buyer: string;
  styleNo: string;
  styleName: string;
  category: GarmentCategory;
  type: SampleType;
  country: TargetMarket;
  sampleman: string;
  status: SampleStatus;
  priority: 'Urgent' | 'High' | 'Normal';
  deadline: string;
  createdAt: string;
  fabricGsm: string;
  colorway: string;
  size: string;
  targetQty: number;
  notes: string;
  machineReqs: string[];
  poms: POMItem[];
  attachments?: SampleAttachment[];
  qcPassed?: boolean;
  qcInspector?: string;
  qcDate?: string;
  qcScore?: number;
  rejectReason?: string;
  rejectCategory?: string;
  rejectedStage?: SampleStatus;
  rejectedBy?: string;
  rejectedAt?: string;
}

export interface Sampleman {
  id: string;
  name: string;
  title: string;
  specialty: string;
  experienceYears: number;
  phone: string;
  machines: string[];
  avatarInitial: string;
  photoUrl?: string;
  isAdmin?: boolean;
  dailyTargetPcs?: number;
  monthlyTargetPcs?: number;
}

export interface ProductionLogEntry {
  id: string;
  samplemanId: string;
  samplemanName: string;
  date: string; // YYYY-MM-DD
  styleNo: string;
  buyer?: string;
  sampleType?: string;
  piecesDone: number;
  qcPassPcs: number;
  alterRejectPcs: number;
  workHours?: number;
  notes?: string;
  createdAt: string;
}

