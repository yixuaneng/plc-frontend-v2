import { apiRequest } from "./client";
import type {
  AdminApprovalsQuery,
  AdminQuotesQuery,
  ApiRequestOptions,
  ApprovalCreatePayload,
  BlogUpsertPayload,
  BroadcastNewsletterPayload,
  CategoryPayload,
  ContactInfoPayload,
  CountryPayload,
  FaqCreatePayload,
  JobUpsertPayload,
  ManufacturerPayload,
  MessageResponse,
  PaginatedApprovalsResponse,
  PaginatedQuotesResponse,
  ProductUpsertPayload,
  QuoteAdminEntity,
  QuoteAdminUpsertPayload,
} from "./types";

interface AdminRequestOptions extends ApiRequestOptions {
  token: string;
}

export function adminLogin(username: string, password: string, options?: Omit<ApiRequestOptions, "token">) {
  return apiRequest<string>("/admin/login", {
    ...options,
    method: "POST",
    body: { username, password },
  });
}

export function adminUploadProductsBatch(csvFile: File, options: AdminRequestOptions) {
  const formData = new FormData();
  formData.append("csv_file", csvFile);

  return apiRequest<{ processed: number; message: string }>("/admin/products/batch", {
    ...options,
    method: "POST",
    formData,
  });
}

export function adminCreateProduct(payload: ProductUpsertPayload, countryIds: number[], options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/products", {
    ...options,
    method: "POST",
    query: { country_ids: countryIds },
    body: payload,
  });
}

export function adminUpdateProduct(productId: number, payload: ProductUpsertPayload, countryIds: number[], options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/products/${productId}`, {
    ...options,
    method: "PUT",
    query: { country_ids: countryIds },
    body: payload,
  });
}

export function adminDeleteProduct(productId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/products/${productId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminBroadcastNewsletter(
  payload: BroadcastNewsletterPayload,
  attachments: File[] = [],
  options: AdminRequestOptions
) {
  const formData = new FormData();
  formData.append("payload", JSON.stringify(payload));
  attachments.forEach((attachment) => formData.append("attachments", attachment));

  return apiRequest<MessageResponse>("/admin/broadcast-newsletter", {
    ...options,
    method: "POST",
    formData,
  });
}

export function adminCreateFaqs(payload: FaqCreatePayload[], options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/faqs", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateFaq(faqId: number, payload: FaqCreatePayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/faqs/${faqId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteFaq(faqId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/faqs/${faqId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminCreateContactInfo(payload: ContactInfoPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/contact-info", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateContactInfo(contactId: number, payload: ContactInfoPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/contact-info/${contactId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteContactInfo(contactId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/contact-info/${contactId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminCreateBlog(payload: BlogUpsertPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/blogs", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateBlog(blogId: number, payload: BlogUpsertPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/blogs/${blogId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteBlog(blogId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/blogs/${blogId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminCreateJob(payload: JobUpsertPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/jobs", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateJob(jobId: number, payload: JobUpsertPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/jobs/${jobId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteJob(jobId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/jobs/${jobId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminCreateCategory(payload: CategoryPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/categories", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateCategory(categoryId: number, payload: CategoryPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/categories/${categoryId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteCategory(categoryId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/categories/${categoryId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminCreateManufacturer(payload: ManufacturerPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/manufacturers", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateManufacturer(manufacturerId: number, payload: ManufacturerPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/manufacturers/${manufacturerId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteManufacturer(manufacturerId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/manufacturers/${manufacturerId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminCreateCountry(payload: CountryPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/countries", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateCountry(countryId: number, payload: CountryPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/countries/${countryId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteCountry(countryId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/countries/${countryId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminGetQuotes(query?: AdminQuotesQuery, options?: AdminRequestOptions) {
  return apiRequest<PaginatedQuotesResponse>("/admin/quotes", {
    ...options,
    method: "GET",
    query,
  });
}

export function adminGetQuoteById(quoteId: number, options: AdminRequestOptions) {
  return apiRequest<QuoteAdminEntity>(`/admin/quote/${quoteId}`, {
    ...options,
    method: "GET",
  });
}

export function adminCreateQuote(payload: QuoteAdminUpsertPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>("/admin/quotes", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function adminUpdateQuote(quoteId: number, payload: QuoteAdminUpsertPayload, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/quote/${quoteId}`, {
    ...options,
    method: "PUT",
    body: payload,
  });
}

export function adminDeleteQuote(quoteId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/quote/${quoteId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminDownloadLogs(date?: string, options?: AdminRequestOptions) {
  return apiRequest<Blob>("/admin/admin_logs", {
    ...options,
    method: "GET",
    query: { date },
    parseAs: "blob",
  });
}

export function adminGetApprovals(query?: AdminApprovalsQuery, options?: AdminRequestOptions) {
  return apiRequest<PaginatedApprovalsResponse>("/admin/approvals", {
    ...options,
    method: "GET",
    query,
  });
}

export function adminCreateApproval(payload: ApprovalCreatePayload, attachment: File | undefined, options: AdminRequestOptions) {
  if (!attachment) {
    return apiRequest<MessageResponse>("/admin/approvals", {
      ...options,
      method: "POST",
      body: payload,
    });
  }

  const formData = new FormData();
  formData.append("payload", JSON.stringify(payload));
  formData.append("attachment", attachment);

  return apiRequest<MessageResponse>("/admin/approvals", {
    ...options,
    method: "POST",
    formData,
  });
}

export function adminDeleteApproval(approvalId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/approvals/${approvalId}`, {
    ...options,
    method: "DELETE",
  });
}

export function adminApproveApproval(approvalId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/approvals/${approvalId}/approve`, {
    ...options,
    method: "PUT",
  });
}

export function adminRejectApproval(approvalId: number, options: AdminRequestOptions) {
  return apiRequest<MessageResponse>(`/admin/approvals/${approvalId}/reject`, {
    ...options,
    method: "PUT",
  });
}

