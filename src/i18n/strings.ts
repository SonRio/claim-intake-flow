import type { ClaimType, DocumentKey, StepId } from '../types';

export type Lang = 'en' | 'vi';
export const LANGS: Lang[] = ['en', 'vi'];
export const LANG_LABEL: Record<Lang, string> = { en: 'EN', vi: 'VI' };

/** Every UI string the wizard renders, per language. Records keep claim types,
 *  documents, steps, and error keys exhaustive and type-checked. */
export interface Dict {
  brand: string;
  tagline: string;
  toggleLanguage: string;
  toLight: string;
  toDark: string;

  stepOf: (n: number, total: number) => string;
  back: string;
  next: string;
  submit: string;
  startOver: string;
  edit: string;
  optional: string;
  required: string;
  notProvided: string;
  yes: string;
  no: string;

  stepTitles: Record<StepId, string>;
  stepHints: Record<StepId, string>;

  claimTypeNames: Record<ClaimType, string>;
  claimTypeDesc: Record<ClaimType, string>;

  // Step 2
  memberInfo: string;
  memberName: string;
  policyNumber: string;
  memberId: string;
  dateOfBirth: string;
  forDependent: string;
  selectDependent: string;
  relationship: Record<'Spouse' | 'Child' | 'Parent', string>;

  // Step 3
  diagnosisDescription: string;
  diagnosisPlaceholder: string;
  icd10Label: string;
  icd10Placeholder: string;
  icd10NoMatch: string;
  treatmentDate: string;
  admissionDate: string;
  dischargeDate: string;
  providerName: string;
  providerPlaceholder: string;
  admissionReason: string;
  lengthOfStay: (n: number) => string;
  majorDental: string;
  majorDentalHint: string;

  // Step 4
  documentNames: Record<DocumentKey, string>;
  uploadPrompt: string;
  uploadHint: string;
  uploading: string;
  remove: string;
  replace: string;
  missingDocsWarning: (n: number) => string;

  // Step 5
  reviewIntro: string;
  sectionClaim: string;
  sectionMember: string;
  sectionDiagnosis: string;
  sectionDocuments: string;
  confirmLabel: string;
  submittedTitle: string;
  submittedBody: string;
  referenceNo: string;

  // Errors
  errors: Record<string, string>;
}

const EN: Dict = {
  brand: 'Claims Intake',
  tagline: 'Submit a claim in five guided steps',
  toggleLanguage: 'Switch language',
  toLight: 'Switch to light theme',
  toDark: 'Switch to dark theme',

  stepOf: (n, total) => `Step ${n} of ${total}`,
  back: 'Back',
  next: 'Continue',
  submit: 'Submit claim',
  startOver: 'Start over',
  edit: 'Edit',
  optional: 'Optional',
  required: 'Required',
  notProvided: 'Not provided',
  yes: 'Yes',
  no: 'No',

  stepTitles: {
    claimType: 'Claim type',
    member: 'Member & policy',
    diagnosis: 'Diagnosis & treatment',
    documents: 'Documents',
    review: 'Review & submit',
  },
  stepHints: {
    claimType: 'What kind of claim are you submitting?',
    member: 'Confirm the member and policy details.',
    diagnosis: 'Tell us about the diagnosis and treatment.',
    documents: 'Upload the supporting documents.',
    review: 'Check everything, then submit.',
  },

  claimTypeNames: {
    OUTPATIENT: 'Outpatient',
    INPATIENT: 'Inpatient',
    DENTAL: 'Dental',
  },
  claimTypeDesc: {
    OUTPATIENT: 'Clinic visits, consultations, day procedures',
    INPATIENT: 'Hospital admission with an overnight stay',
    DENTAL: 'Dental treatment, check-ups, procedures',
  },

  memberInfo: 'Member information',
  memberName: 'Member name',
  policyNumber: 'Policy number',
  memberId: 'Member ID',
  dateOfBirth: 'Date of birth',
  forDependent: 'This claim is for a dependent',
  selectDependent: 'Select dependent',
  relationship: { Spouse: 'Spouse', Child: 'Child', Parent: 'Parent' },

  diagnosisDescription: 'Diagnosis description',
  diagnosisPlaceholder: 'Describe the condition or symptoms',
  icd10Label: 'ICD-10 code',
  icd10Placeholder: 'Search by code or description',
  icd10NoMatch: 'No matching codes',
  treatmentDate: 'Treatment date',
  admissionDate: 'Admission date',
  dischargeDate: 'Discharge date',
  providerName: 'Provider / hospital',
  providerPlaceholder: 'Search or type a provider name',
  admissionReason: 'Reason for admission',
  lengthOfStay: (n) => `Length of stay: ${n} day${n === 1 ? '' : 's'}`,
  majorDental: 'Major dental work',
  majorDentalHint: 'Crowns, bridges, implants, root canal — requires a treatment plan',

  documentNames: {
    medical_receipt: 'Medical receipt',
    prescription: 'Prescription',
    discharge_summary: 'Discharge summary',
    itemized_bill: 'Itemized bill',
    dental_receipt: 'Dental receipt',
    treatment_plan: 'Treatment plan',
  },
  uploadPrompt: 'Click to upload or drag a file here',
  uploadHint: 'PDF, JPG or PNG · up to 10 MB',
  uploading: 'Uploading…',
  remove: 'Remove',
  replace: 'Replace',
  missingDocsWarning: (n) =>
    `${n} required document${n === 1 ? '' : 's'} still missing`,

  reviewIntro: 'Please review your claim before submitting.',
  sectionClaim: 'Claim type',
  sectionMember: 'Member & policy',
  sectionDiagnosis: 'Diagnosis & treatment',
  sectionDocuments: 'Documents',
  confirmLabel: 'I confirm this information is accurate.',
  submittedTitle: 'Claim submitted',
  submittedBody: 'Your claim has been received and is now being processed.',
  referenceNo: 'Reference',

  errors: {
    errRequired: 'This field is required',
    errClaimType: 'Please select a claim type',
    errIcd10: 'Please select an ICD-10 code',
    errDependent: 'Please select a dependent',
    errFutureDob: 'Date of birth cannot be in the future',
    errDateRange: 'Discharge date must be on or after admission date',
    errDocuments: 'Upload all required documents to continue',
    errConfirm: 'Please confirm before submitting',
    errFileType: 'Only PDF, JPG and PNG files are allowed',
    errFileSize: 'File exceeds the 10 MB limit',
  },
};

const VI: Dict = {
  brand: 'Khai báo Bồi thường',
  tagline: 'Nộp yêu cầu bồi thường qua 5 bước hướng dẫn',
  toggleLanguage: 'Đổi ngôn ngữ',
  toLight: 'Chuyển giao diện sáng',
  toDark: 'Chuyển giao diện tối',

  stepOf: (n, total) => `Bước ${n} / ${total}`,
  back: 'Quay lại',
  next: 'Tiếp tục',
  submit: 'Gửi yêu cầu',
  startOver: 'Làm lại',
  edit: 'Sửa',
  optional: 'Tùy chọn',
  required: 'Bắt buộc',
  notProvided: 'Chưa nhập',
  yes: 'Có',
  no: 'Không',

  stepTitles: {
    claimType: 'Loại yêu cầu',
    member: 'Thành viên & hợp đồng',
    diagnosis: 'Chẩn đoán & điều trị',
    documents: 'Tài liệu',
    review: 'Kiểm tra & gửi',
  },
  stepHints: {
    claimType: 'Bạn muốn nộp loại yêu cầu nào?',
    member: 'Xác nhận thông tin thành viên và hợp đồng.',
    diagnosis: 'Cung cấp thông tin chẩn đoán và điều trị.',
    documents: 'Tải lên các tài liệu chứng từ.',
    review: 'Kiểm tra lại tất cả rồi gửi.',
  },

  claimTypeNames: {
    OUTPATIENT: 'Ngoại trú',
    INPATIENT: 'Nội trú',
    DENTAL: 'Nha khoa',
  },
  claimTypeDesc: {
    OUTPATIENT: 'Khám tại phòng khám, tư vấn, thủ thuật trong ngày',
    INPATIENT: 'Nhập viện có lưu trú qua đêm',
    DENTAL: 'Điều trị, khám và thủ thuật nha khoa',
  },

  memberInfo: 'Thông tin thành viên',
  memberName: 'Tên thành viên',
  policyNumber: 'Số hợp đồng',
  memberId: 'Mã thành viên',
  dateOfBirth: 'Ngày sinh',
  forDependent: 'Yêu cầu này dành cho người phụ thuộc',
  selectDependent: 'Chọn người phụ thuộc',
  relationship: { Spouse: 'Vợ/Chồng', Child: 'Con', Parent: 'Cha/Mẹ' },

  diagnosisDescription: 'Mô tả chẩn đoán',
  diagnosisPlaceholder: 'Mô tả tình trạng hoặc triệu chứng',
  icd10Label: 'Mã ICD-10',
  icd10Placeholder: 'Tìm theo mã hoặc mô tả',
  icd10NoMatch: 'Không có mã phù hợp',
  treatmentDate: 'Ngày điều trị',
  admissionDate: 'Ngày nhập viện',
  dischargeDate: 'Ngày xuất viện',
  providerName: 'Cơ sở / bệnh viện',
  providerPlaceholder: 'Tìm hoặc nhập tên cơ sở',
  admissionReason: 'Lý do nhập viện',
  lengthOfStay: (n) => `Thời gian lưu trú: ${n} ngày`,
  majorDental: 'Nha khoa lớn',
  majorDentalHint: 'Mão, cầu, cấy ghép, lấy tủy — cần kế hoạch điều trị',

  documentNames: {
    medical_receipt: 'Hóa đơn y tế',
    prescription: 'Đơn thuốc',
    discharge_summary: 'Giấy ra viện',
    itemized_bill: 'Bảng kê chi tiết',
    dental_receipt: 'Hóa đơn nha khoa',
    treatment_plan: 'Kế hoạch điều trị',
  },
  uploadPrompt: 'Bấm để tải lên hoặc kéo tệp vào đây',
  uploadHint: 'PDF, JPG hoặc PNG · tối đa 10 MB',
  uploading: 'Đang tải lên…',
  remove: 'Xóa',
  replace: 'Thay tệp',
  missingDocsWarning: (n) => `Còn thiếu ${n} tài liệu bắt buộc`,

  reviewIntro: 'Vui lòng kiểm tra yêu cầu trước khi gửi.',
  sectionClaim: 'Loại yêu cầu',
  sectionMember: 'Thành viên & hợp đồng',
  sectionDiagnosis: 'Chẩn đoán & điều trị',
  sectionDocuments: 'Tài liệu',
  confirmLabel: 'Tôi xác nhận thông tin trên là chính xác.',
  submittedTitle: 'Đã gửi yêu cầu',
  submittedBody: 'Yêu cầu của bạn đã được tiếp nhận và đang được xử lý.',
  referenceNo: 'Mã tham chiếu',

  errors: {
    errRequired: 'Trường này là bắt buộc',
    errClaimType: 'Vui lòng chọn loại yêu cầu',
    errIcd10: 'Vui lòng chọn mã ICD-10',
    errDependent: 'Vui lòng chọn người phụ thuộc',
    errFutureDob: 'Ngày sinh không thể ở tương lai',
    errDateRange: 'Ngày xuất viện phải bằng hoặc sau ngày nhập viện',
    errDocuments: 'Tải lên đủ tài liệu bắt buộc để tiếp tục',
    errConfirm: 'Vui lòng xác nhận trước khi gửi',
    errFileType: 'Chỉ chấp nhận tệp PDF, JPG và PNG',
    errFileSize: 'Tệp vượt quá giới hạn 10 MB',
  },
};

export const STRINGS: Record<Lang, Dict> = { en: EN, vi: VI };
