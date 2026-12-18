import type { CtOrganizationDetails } from "../store.types";
import type { CtGetApiResponse, CtPostApiResponse } from "./request.types";

export type CtFetchOrganizationsResponse = CtGetApiResponse<CtOrganizationDetails[]>

export type CtFetchOrganizationByIdResponse = CtGetApiResponse<CtOrganizationDetails>

export type CtCreateOrganizationResponse = CtPostApiResponse<CtOrganizationDetails>