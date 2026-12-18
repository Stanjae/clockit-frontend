export type CtGetApiResponseWithPagination<T> = {
  statusCode: number
  success: boolean
  message: string
  data: T
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export type CtGetApiResponse<T> = {
  status: boolean
  message: string
  data: T
  path: string
}

export type CtPostApiResponse<T> = {
  status: boolean
  message: string
  data: T
}

export type CtBaseQueryParams = {
  page: number
  perPage?: number
  search_query?: string
  per_page?: number
}
