export type LangCode = string;
export type CountryCode = string;
export type QueryParamValue = string | number | boolean | null | undefined | Array<string | number | boolean>;

export interface QueryParams {
  [key: string]: QueryParamValue;
}

export interface ApiRequestOptions {
  lang?: LangCode;
  country?: CountryCode;
  token?: string;
}

export interface Manufacturer {
  id: number;
  name: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Country {
  id: number;
  name: string;
  code: string;
}

export interface ProductPreview {
  id: number;
  name: string;
  part_number: string;
  manufacturer: Manufacturer;
  image_url: string;
}

export interface ProductPreviewWithQuantity extends ProductPreview {
  quantity: number;
}

export interface ProductDetail extends ProductPreview {
  stock: boolean;
  description: string;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
}

export interface ContactInfo {
  id: number;
  address: string;
  phone: string;
  email: string;
  working_hours: string;
  country: string;
}

export interface BlogPreview {
  id: number;
  title: string;
  categories: Category[];
  image_url: string;
  published_by: string;
  created_at: string;
  updated_at: string;
}

export interface BlogDetail extends BlogPreview {
  content: string;
}

export interface JobPreview {
  id: number;
  title: string;
  country: string;
  location: string;
  job_type: string;
  posted_date: string;
}

export interface JobDetail extends JobPreview {
  industry: string;
  requirements: string;
  responsibilities: string;
  description: string;
  working_hours: string;
}

export interface MessageResponse {
  message: string;
}

export interface HealthResponse {
  status: "ok";
}

export interface PaginatedProductsResponse {
  product_previews: ProductPreview[];
  page: number;
  per_page: number;
  total: number;
}

export interface BlogSearchRequest {
  search?: string;
  categories?: Array<string | Category>;
}

export interface PaginatedBlogsResponse {
  page: number;
  per_page: number;
  total: number;
  blog_previews: BlogPreview[];
}

export interface EnquiryPayload {
  name: string;
  company_name: string;
  country_code: string;
  phone: string;
  email: string;
  message: string;
}

export interface QuotePayload extends EnquiryPayload {
  product_previews_with_quantity: ProductPreviewWithQuantity[];
}

export interface JobApplicationPayload {
  first_name: string;
  last_name: string;
  email: string;
  country_code: string;
  phone: string;
  experience: string;
}

export interface CareerApplicationPayload {
  name: string;
  email: string;
  role_interest: string;
  message: string;
}

export interface ProductUpsertPayload {
  id: number;
  name: string;
  part_number: string;
  manufacturer: Manufacturer;
  image_url: string;
  stock: boolean;
  description: string;
}

export interface BroadcastNewsletterPayload {
  subject: string;
  content: string;
}

export interface FaqCreatePayload {
  question: string;
  answer: string;
}

export interface ContactInfoPayload {
  address: string;
  phone: string;
  email: string;
  working_hours: string;
  country: string;
}

export interface BlogUpsertPayload {
  blog: BlogDetail;
  categories: Category[];
}

export interface JobUpsertPayload {
  title: string;
  country: string;
  location: string;
  job_type: string;
  posted_date: string;
  industry: string;
  requirements: string;
  responsibilities: string;
  description: string;
  working_hours: string;
}

export interface CategoryPayload {
  name: string;
}

export interface ManufacturerPayload {
  name: string;
}

export interface CountryPayload {
  name: string;
  code: string;
}

export interface QuoteAdminEntity extends QuotePayload {
  id: number;
  created_at: string;
  is_paid: boolean;
  total_amount: number;
}

export interface QuoteAdminUpsertPayload extends QuotePayload {
  is_paid: boolean;
  total_amount: number;
}

export interface PaginatedQuotesResponse {
  page: number;
  per_page: number;
  total: number;
  quotes: QuoteAdminEntity[];
}

export interface Approval {
  id: number;
  type: string;
  payload: string;
  is_approved: boolean;
  requester: string;
  request_date: string;
  attachment_url?: string;
}

export interface ApprovalCreatePayload {
  type: string;
  payload: string;
  is_approved?: boolean;
  requester?: string;
  request_date?: string;
  attachment_url?: string;
}

export interface PaginatedApprovalsResponse {
  page: number;
  per_page: number;
  total: number;
  approvals: Approval[];
}

export interface ProductListQuery extends QueryParams {
  page?: number;
  per_page?: number;
  category?: string;
  manufacturer?: string;
  search?: string;
}

export interface BlogListQuery extends QueryParams {
  page?: number;
  per_page?: number;
}

export interface SemanticSearchQuery extends QueryParams {
  query: string;
  top_k?: number;
}

export interface AdminQuotesQuery extends QueryParams {
  search?: string;
  page?: number;
  per_page?: number;
}

export interface AdminApprovalsQuery extends QueryParams {
  approval_id?: number;
  approval_type?: string;
  is_approved?: boolean;
  page?: number;
  per_page?: number;
}
