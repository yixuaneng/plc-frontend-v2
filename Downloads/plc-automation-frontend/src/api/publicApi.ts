import { apiRequest } from "./client";
import type {
  ApiRequestOptions,
  BlogDetail,
  BlogListQuery,
  BlogSearchRequest,
  CareerApplicationPayload,
  ContactInfo,
  Country,
  EnquiryPayload,
  Faq,
  HealthResponse,
  JobApplicationPayload,
  JobDetail,
  JobPreview,
  MessageResponse,
  PaginatedBlogsResponse,
  PaginatedProductsResponse,
  ProductDetail,
  ProductListQuery,
  ProductPreview,
  QuotePayload,
  SemanticSearchQuery,
} from "./types";

function normalizeBlogSearchPayload(payload: BlogSearchRequest) {
  return {
    search: payload.search,
    categories: payload.categories?.map((category) =>
      typeof category === "string" ? category : category.name
    ),
  };
}

export function getHealth(options?: ApiRequestOptions) {
  return apiRequest<HealthResponse>("/health", {
    ...options,
    method: "GET",
  });
}

export function submitEnquiry(payload: EnquiryPayload, options?: ApiRequestOptions) {
  return apiRequest<MessageResponse>("/enquiry", {
    ...options,
    method: "POST",
    body: payload,
  });
}

export function submitQuote(payload: QuotePayload, attachment?: File, options?: ApiRequestOptions) {
  const formData = new FormData();
  formData.append("payload", JSON.stringify(payload));
  if (attachment) {
    formData.append("attachment", attachment);
  }

  return apiRequest<MessageResponse>("/quote", {
    ...options,
    method: "POST",
    formData,
  });
}

export function subscribeNewsletter(email: string, options?: ApiRequestOptions) {
  return apiRequest<MessageResponse>("/newsletter", {
    ...options,
    method: "POST",
    body: { email },
  });
}

export function getProducts(query?: ProductListQuery, options?: ApiRequestOptions) {
  return apiRequest<PaginatedProductsResponse>("/products", {
    ...options,
    method: "GET",
    query,
  });
}

export function getProductById(productId: number, options?: ApiRequestOptions) {
  return apiRequest<ProductDetail>(`/products/${productId}`, {
    ...options,
    method: "GET",
  });
}

export function getFaqs(options?: ApiRequestOptions) {
  return apiRequest<Faq[]>("/faqs", {
    ...options,
    method: "GET",
  });
}

export function getContactInfos(options?: ApiRequestOptions) {
  return apiRequest<ContactInfo[]>("/contact-info", {
    ...options,
    method: "GET",
  });
}

export function getContactInfoByCountry(country: string, options?: ApiRequestOptions) {
  return apiRequest<ContactInfo>(`/contact-info/${country}`, {
    ...options,
    method: "GET",
  });
}

export function getCategories(options?: ApiRequestOptions) {
  return apiRequest<Array<{ id: number; name: string }>>("/categories", {
    ...options,
    method: "GET",
  });
}

export function getManufacturers(options?: ApiRequestOptions) {
  return apiRequest<Array<{ id: number; name: string }>>("/manufacturers", {
    ...options,
    method: "GET",
  });
}

export function getCountries(options?: ApiRequestOptions) {
  return apiRequest<Country[]>("/countries", {
    ...options,
    method: "GET",
  });
}

export function getBlogs(payload: BlogSearchRequest, query?: BlogListQuery, options?: ApiRequestOptions) {
  return apiRequest<PaginatedBlogsResponse>("/blogs/", {
    ...options,
    method: "POST",
    query,
    body: normalizeBlogSearchPayload(payload),
  });
}

export function getBlogById(blogId: number, options?: ApiRequestOptions) {
  return apiRequest<BlogDetail>(`/blogs/${blogId}`, {
    ...options,
    method: "GET",
  });
}

export function semanticSearch(query: SemanticSearchQuery, options?: ApiRequestOptions) {
  return apiRequest<ProductPreview[]>("/semantic-search", {
    ...options,
    method: "GET",
    query,
  });
}

export function getJobs(options?: ApiRequestOptions) {
  return apiRequest<JobPreview[]>("/jobs/", {
    ...options,
    method: "GET",
  });
}

export function getJobById(jobId: number, options?: ApiRequestOptions) {
  return apiRequest<JobDetail>(`/jobs/${jobId}`, {
    ...options,
    method: "GET",
  });
}

export function submitJobApplication(jobId: number, payload: JobApplicationPayload, resume: File, options?: ApiRequestOptions) {
  const formData = new FormData();
  formData.append("payload", JSON.stringify(payload));
  formData.append("resume", resume);

  return apiRequest<MessageResponse>(`/jobs/${jobId}/application`, {
    ...options,
    method: "POST",
    formData,
  });
}

export function submitCareerApplication(payload: CareerApplicationPayload, cv?: File, options?: ApiRequestOptions) {
  const formData = new FormData();
  formData.append("payload", JSON.stringify(payload));
  if (cv) {
    formData.append("resume", cv);
  }

  return apiRequest<MessageResponse>("/jobs/0/application", {
    ...options,
    method: "POST",
    formData,
  });
}


