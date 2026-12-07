import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  detectorCoverageRequestSchema,
  type DetectorCoverageRequest,
} from "../models/detector-coverage-request.js";
import {
  detectorCoverageStatisticsRequestSchema,
  type DetectorCoverageStatisticsRequest,
} from "../models/detector-coverage-statistics-request.js";
import {
  detectorFreeTrialDaysRemainingRequestSchema,
  type DetectorFreeTrialDaysRemainingRequest,
} from "../models/detector-free-trial-days-remaining-request.js";
import {
  detectorUsageStatisticsRequestSchema,
  type DetectorUsageStatisticsRequest,
} from "../models/detector-usage-statistics-request.js";
import {
  getCoverageStatisticsResponseSchema,
  type GetCoverageStatisticsResponse,
} from "../models/get-coverage-statistics-response.js";
import {
  getMalwareScanSettingsResponseSchema,
  type GetMalwareScanSettingsResponse,
} from "../models/get-malware-scan-settings-response.js";
import {
  getOrganizationStatisticsResponseSchema,
  type GetOrganizationStatisticsResponse,
} from "../models/get-organization-statistics-response.js";
import {
  getRemainingFreeTrialDaysResponseSchema,
  type GetRemainingFreeTrialDaysResponse,
} from "../models/get-remaining-free-trial-days-response.js";
import {
  getUsageStatisticsResponseSchema,
  type GetUsageStatisticsResponse,
} from "../models/get-usage-statistics-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import { listCoverageResponseSchema, type ListCoverageResponse } from "../models/list-coverage-response.js";
import {
  objectMalwareScanSendRequestSchema,
  type ObjectMalwareScanSendRequest,
} from "../models/object-malware-scan-send-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Coverage Statistics
   *
   * @remarks
   * Retrieves aggregated statistics for your account. If you are a GuardDuty administrator, you can
   * retrieve the statistics for all the resources associated with the active member accounts in
   * your organization who have enabled Runtime Monitoring and have the GuardDuty security agent
   * running on their resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetCoverageStatistics2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCoverageStatistics2(
    request: Operations.GetCoverageStatistics2Request,
    options?: RequestOptions,
  ): ApiPromise<GetCoverageStatisticsResponse, Operations.GetCoverageStatistics2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/coverage/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorCoverageStatisticsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCoverageStatisticsResponseSchema },
        errorFactory: Operations.GetCoverageStatistics2Error,
      },
      options,
    );
  }

  /**
   * Get Malware Scan Settings
   *
   * @remarks
   * Returns the details of the malware scan settings. There might be regional differences because
   * some data sources might not be available in all the Amazon Web Services Regions where GuardDuty
   * is presently supported. For more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetMalwareScanSettings2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMalwareScanSettings2(
    request: Operations.GetMalwareScanSettings2Request,
    options?: RequestOptions,
  ): ApiPromise<GetMalwareScanSettingsResponse, Operations.GetMalwareScanSettings2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/malware-scan-settings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMalwareScanSettingsResponseSchema },
        errorFactory: Operations.GetMalwareScanSettings2Error,
      },
      options,
    );
  }

  /**
   * Get Organization Statistics
   *
   * @remarks
   * Retrieves how many active member accounts have each feature enabled within GuardDuty. Only a
   * delegated GuardDuty administrator of an organization can run this API. When you create a new
   * organization, it might take up to 24 hours to generate the statistics for the entire
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetOrganizationStatisticsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOrganizationStatistics(
    options?: RequestOptions,
  ): ApiPromise<GetOrganizationStatisticsResponse, Operations.GetOrganizationStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/organization/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getOrganizationStatisticsResponseSchema },
        errorFactory: Operations.GetOrganizationStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Remaining Free Trial Days
   *
   * @remarks
   * Provides the number of days left for each data source used in the free trial period.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetRemainingFreeTrialDays2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRemainingFreeTrialDays2(
    request: Operations.GetRemainingFreeTrialDays2Request,
    options?: RequestOptions,
  ): ApiPromise<GetRemainingFreeTrialDaysResponse, Operations.GetRemainingFreeTrialDays2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/freeTrial/daysRemaining"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFreeTrialDaysRemainingRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getRemainingFreeTrialDaysResponseSchema },
        errorFactory: Operations.GetRemainingFreeTrialDays2Error,
      },
      options,
    );
  }

  /**
   * Get Usage Statistics
   *
   * @remarks
   * Lists Amazon GuardDuty usage statistics over the last 30 days for the specified detector ID.
   * For newly enabled detectors or data sources, the cost returned will include only the usage so
   * far under 30 days. This may differ from the cost metrics in the console, which project usage
   * over 30 days to provide a monthly cost estimate. For more information, see Understanding How
   * Usage Costs are Calculated.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetUsageStatistics2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUsageStatistics2(
    request: Operations.GetUsageStatistics2Request,
    options?: RequestOptions,
  ): ApiPromise<GetUsageStatisticsResponse, Operations.GetUsageStatistics2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/usage/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorUsageStatisticsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getUsageStatisticsResponseSchema },
        errorFactory: Operations.GetUsageStatistics2Error,
      },
      options,
    );
  }

  /**
   * List Coverage
   *
   * @remarks
   * Lists coverage details for your GuardDuty account. If you're a GuardDuty administrator, you can
   * retrieve all resources associated with the active member accounts in your organization. Make
   * sure the accounts have Runtime Monitoring enabled and GuardDuty agent running on their
   * resources.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListCoverage2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoverage2(
    request: Operations.ListCoverage2Request,
    options?: RequestOptions,
  ): ApiPromise<ListCoverageResponse, Operations.ListCoverage2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/coverage"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorCoverageRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCoverageResponseSchema },
        errorFactory: Operations.ListCoverage2Error,
      },
      options,
    );
  }

  /**
   * Send Object Malware Scan
   *
   * @remarks
   * Initiates a malware scan for a specific S3 object. This API allows you to perform on-demand
   * malware scanning of individual objects in S3 buckets that have Malware Protection for S3
   * enabled. When you use this API, the Amazon Web Services service terms for GuardDuty Malware
   * Protection apply. For more information, see Amazon Web Services service terms for GuardDuty
   * Malware Protection.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendObjectMalwareScanError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendObjectMalwareScan(
    request: Operations.SendObjectMalwareScanRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.SendObjectMalwareScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/object-malware-scan/send"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => objectMalwareScanSendRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.SendObjectMalwareScanError,
      },
      options,
    );
  }

  /**
   * Update Malware Scan Settings
   *
   * @remarks
   * Updates the malware scan settings. There might be regional differences because some data
   * sources might not be available in all the Amazon Web Services Regions where GuardDuty is
   * presently supported. For more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateMalwareScanSettings2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMalwareScanSettings2(
    request: Operations.UpdateMalwareScanSettings2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateMalwareScanSettings2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/malware-scan-settings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => getMalwareScanSettingsResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateMalwareScanSettings2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type GetCoverageStatistics2Request = {
    /**
     * The unique ID of the GuardDuty detector. To find the detectorId in the current Region, see
     * the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorCoverageStatisticsRequest;
  };

  export class GetCoverageStatistics2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoverageStatistics2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMalwareScanSettings2Request = {
    /**
     * The unique ID of the detector that is associated with this scan. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
  };

  export class GetMalwareScanSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMalwareScanSettings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export class GetOrganizationStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOrganizationStatisticsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetRemainingFreeTrialDays2Request = {
    /**
     * The unique ID of the detector of the GuardDuty member account. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFreeTrialDaysRemainingRequest;
  };

  export class GetRemainingFreeTrialDays2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRemainingFreeTrialDays2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetUsageStatistics2Request = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose usage statistics you want
     * to retrieve. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorUsageStatisticsRequest;
  };

  export class GetUsageStatistics2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsageStatistics2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListCoverage2Request = {
    /**
     * The unique ID of the detector whose coverage details you want to retrieve. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorCoverageRequest;
  };

  export class ListCoverage2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoverage2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type SendObjectMalwareScanRequest = {
    body?: ObjectMalwareScanSendRequest;
  };

  export class SendObjectMalwareScanError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendObjectMalwareScanError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateMalwareScanSettings2Request = {
    /**
     * The unique ID of the detector that specifies the GuardDuty service where you want to update
     * scan settings. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: GetMalwareScanSettingsResponse;
  };

  export class UpdateMalwareScanSettings2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMalwareScanSettings2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }
}
