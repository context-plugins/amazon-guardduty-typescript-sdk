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
  createDetectorResponseSchema,
  type CreateDetectorResponse,
} from "../models/create-detector-response.js";
import { createFilterResponseSchema, type CreateFilterResponse } from "../models/create-filter-response.js";
import { createIpSetResponseSchema, type CreateIpSetResponse } from "../models/create-ip-set-response.js";
import {
  createMembersResponseSchema,
  type CreateMembersResponse,
} from "../models/create-members-response.js";
import {
  createPublishingDestinationResponseSchema,
  type CreatePublishingDestinationResponse,
} from "../models/create-publishing-destination-response.js";
import {
  createThreatIntelSetResponseSchema,
  type CreateThreatIntelSetResponse,
} from "../models/create-threat-intel-set-response.js";
import {
  deleteMembersResponseSchema,
  type DeleteMembersResponse,
} from "../models/delete-members-response.js";
import {
  describeMalwareScansResponseSchema,
  type DescribeMalwareScansResponse,
} from "../models/describe-malware-scans-response.js";
import {
  describeOrganizationConfigurationResponseSchema,
  type DescribeOrganizationConfigurationResponse,
} from "../models/describe-organization-configuration-response.js";
import {
  describePublishingDestinationResponseSchema,
  type DescribePublishingDestinationResponse,
} from "../models/describe-publishing-destination-response.js";
import { detectorAdminRequestSchema, type DetectorAdminRequest } from "../models/detector-admin-request.js";
import {
  detectorAdministratorRequestSchema,
  type DetectorAdministratorRequest,
} from "../models/detector-administrator-request.js";
import {
  detectorCoverageRequestSchema,
  type DetectorCoverageRequest,
} from "../models/detector-coverage-request.js";
import {
  detectorCoverageStatisticsRequestSchema,
  type DetectorCoverageStatisticsRequest,
} from "../models/detector-coverage-statistics-request.js";
import {
  detectorFilterRequestUpdateFilterSchema,
  type DetectorFilterRequestUpdateFilter,
} from "../models/detector-filter-request-update-filter.js";
import {
  detectorFilterRequestSchema,
  type DetectorFilterRequest,
} from "../models/detector-filter-request.js";
import {
  detectorFindingsArchiveRequestSchema,
  type DetectorFindingsArchiveRequest,
} from "../models/detector-findings-archive-request.js";
import {
  detectorFindingsCreateRequestSchema,
  type DetectorFindingsCreateRequest,
} from "../models/detector-findings-create-request.js";
import {
  detectorFindingsFeedbackRequestSchema,
  type DetectorFindingsFeedbackRequest,
} from "../models/detector-findings-feedback-request.js";
import {
  detectorFindingsGetRequestSchema,
  type DetectorFindingsGetRequest,
} from "../models/detector-findings-get-request.js";
import {
  detectorFindingsRequestSchema,
  type DetectorFindingsRequest,
} from "../models/detector-findings-request.js";
import {
  detectorFindingsStatisticsRequestSchema,
  type DetectorFindingsStatisticsRequest,
} from "../models/detector-findings-statistics-request.js";
import {
  detectorFindingsUnarchiveRequestSchema,
  type DetectorFindingsUnarchiveRequest,
} from "../models/detector-findings-unarchive-request.js";
import {
  detectorFreeTrialDaysRemainingRequestSchema,
  type DetectorFreeTrialDaysRemainingRequest,
} from "../models/detector-free-trial-days-remaining-request.js";
import {
  detectorIpsetRequestUpdateIpSetSchema,
  type DetectorIpsetRequestUpdateIpSet,
} from "../models/detector-ipset-request-update-ip-set.js";
import { detectorIpsetRequestSchema, type DetectorIpsetRequest } from "../models/detector-ipset-request.js";
import {
  detectorMalwareScansRequestSchema,
  type DetectorMalwareScansRequest,
} from "../models/detector-malware-scans-request.js";
import {
  detectorMasterRequestSchema,
  type DetectorMasterRequest,
} from "../models/detector-master-request.js";
import {
  detectorMemberDeleteRequestSchema,
  type DetectorMemberDeleteRequest,
} from "../models/detector-member-delete-request.js";
import {
  detectorMemberDetectorGetRequestSchema,
  type DetectorMemberDetectorGetRequest,
} from "../models/detector-member-detector-get-request.js";
import {
  detectorMemberDetectorUpdateRequestSchema,
  type DetectorMemberDetectorUpdateRequest,
} from "../models/detector-member-detector-update-request.js";
import {
  detectorMemberDisassociateRequestSchema,
  type DetectorMemberDisassociateRequest,
} from "../models/detector-member-disassociate-request.js";
import {
  detectorMemberGetRequestSchema,
  type DetectorMemberGetRequest,
} from "../models/detector-member-get-request.js";
import {
  detectorMemberInviteRequestSchema,
  type DetectorMemberInviteRequest,
} from "../models/detector-member-invite-request.js";
import {
  detectorMemberRequestSchema,
  type DetectorMemberRequest,
} from "../models/detector-member-request.js";
import {
  detectorMemberStartRequestSchema,
  type DetectorMemberStartRequest,
} from "../models/detector-member-start-request.js";
import {
  detectorMemberStopRequestSchema,
  type DetectorMemberStopRequest,
} from "../models/detector-member-stop-request.js";
import {
  detectorPublishingDestinationRequestUpdatePublishingDestinationSchema,
  type DetectorPublishingDestinationRequestUpdatePublishingDestination,
} from "../models/detector-publishing-destination-request-update-publishing-destination.js";
import {
  detectorPublishingDestinationRequestSchema,
  type DetectorPublishingDestinationRequest,
} from "../models/detector-publishing-destination-request.js";
import {
  detectorRequestUpdateDetectorSchema,
  type DetectorRequestUpdateDetector,
} from "../models/detector-request-update-detector.js";
import { detectorRequestSchema, type DetectorRequest } from "../models/detector-request.js";
import {
  detectorThreatintelsetRequestUpdateThreatIntelSetSchema,
  type DetectorThreatintelsetRequestUpdateThreatIntelSet,
} from "../models/detector-threatintelset-request-update-threat-intel-set.js";
import {
  detectorThreatintelsetRequestSchema,
  type DetectorThreatintelsetRequest,
} from "../models/detector-threatintelset-request.js";
import {
  detectorUsageStatisticsRequestSchema,
  type DetectorUsageStatisticsRequest,
} from "../models/detector-usage-statistics-request.js";
import {
  disassociateMembersResponseSchema,
  type DisassociateMembersResponse,
} from "../models/disassociate-members-response.js";
import {
  getAdministratorAccountResponseSchema,
  type GetAdministratorAccountResponse,
} from "../models/get-administrator-account-response.js";
import {
  getCoverageStatisticsResponseSchema,
  type GetCoverageStatisticsResponse,
} from "../models/get-coverage-statistics-response.js";
import { getDetectorResponseSchema, type GetDetectorResponse } from "../models/get-detector-response.js";
import { getFilterResponseSchema, type GetFilterResponse } from "../models/get-filter-response.js";
import { getFindingsResponseSchema, type GetFindingsResponse } from "../models/get-findings-response.js";
import {
  getFindingsStatisticsResponseSchema,
  type GetFindingsStatisticsResponse,
} from "../models/get-findings-statistics-response.js";
import { getIpSetResponseSchema, type GetIpSetResponse } from "../models/get-ip-set-response.js";
import {
  getMalwareScanSettingsResponseSchema,
  type GetMalwareScanSettingsResponse,
} from "../models/get-malware-scan-settings-response.js";
import {
  getMasterAccountResponseSchema,
  type GetMasterAccountResponse,
} from "../models/get-master-account-response.js";
import {
  getMemberDetectorsResponseSchema,
  type GetMemberDetectorsResponse,
} from "../models/get-member-detectors-response.js";
import { getMembersResponseSchema, type GetMembersResponse } from "../models/get-members-response.js";
import {
  getRemainingFreeTrialDaysResponseSchema,
  type GetRemainingFreeTrialDaysResponse,
} from "../models/get-remaining-free-trial-days-response.js";
import {
  getThreatIntelSetResponseSchema,
  type GetThreatIntelSetResponse,
} from "../models/get-threat-intel-set-response.js";
import {
  getUsageStatisticsResponseSchema,
  type GetUsageStatisticsResponse,
} from "../models/get-usage-statistics-response.js";
import {
  internalServerErrorExceptionSchema,
  type InternalServerErrorException,
} from "../models/internal-server-error-exception.js";
import {
  inviteMembersResponseSchema,
  type InviteMembersResponse,
} from "../models/invite-members-response.js";
import { listCoverageResponseSchema, type ListCoverageResponse } from "../models/list-coverage-response.js";
import {
  listDetectorsResponseSchema,
  type ListDetectorsResponse,
} from "../models/list-detectors-response.js";
import { listFiltersResponseSchema, type ListFiltersResponse } from "../models/list-filters-response.js";
import { listFindingsResponseSchema, type ListFindingsResponse } from "../models/list-findings-response.js";
import { listIpSetsResponseSchema, type ListIpSetsResponse } from "../models/list-ip-sets-response.js";
import { listMembersResponseSchema, type ListMembersResponse } from "../models/list-members-response.js";
import {
  listPublishingDestinationsResponseSchema,
  type ListPublishingDestinationsResponse,
} from "../models/list-publishing-destinations-response.js";
import {
  listThreatIntelSetsResponseSchema,
  type ListThreatIntelSetsResponse,
} from "../models/list-threat-intel-sets-response.js";
import {
  startMonitoringMembersResponseSchema,
  type StartMonitoringMembersResponse,
} from "../models/start-monitoring-members-response.js";
import {
  stopMonitoringMembersResponseSchema,
  type StopMonitoringMembersResponse,
} from "../models/stop-monitoring-members-response.js";
import { updateFilterResponseSchema, type UpdateFilterResponse } from "../models/update-filter-response.js";
import {
  updateMemberDetectorsResponseSchema,
  type UpdateMemberDetectorsResponse,
} from "../models/update-member-detectors-response.js";
import type { Servers } from "../servers.js";

export class Detector {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Administrator Invitation
   *
   * @remarks
   * Accepts the invitation to be a member account and get monitored by a GuardDuty administrator
   * account that sent the invitation.
   *
   * @returns Success
   *
   * @throws {@link Detector.AcceptAdministratorInvitation2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptAdministratorInvitation2(
    request: Detector.AcceptAdministratorInvitation2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.AcceptAdministratorInvitation2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/administrator"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorAdministratorRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.AcceptAdministratorInvitation2Error,
      },
      options,
    );
  }

  /**
   * Accept Invitation
   *
   * @remarks
   * Accepts the invitation to be monitored by a GuardDuty administrator account.
   *
   * @returns Success
   *
   * @throws {@link Detector.AcceptInvitationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  acceptInvitation(
    request: Detector.AcceptInvitationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.AcceptInvitationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/master"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMasterRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.AcceptInvitationError,
      },
      options,
    );
  }

  /**
   * Archive Findings
   *
   * @remarks
   * Archives GuardDuty findings that are specified by the list of finding IDs. Only the
   * administrator account can archive findings. Member accounts don't have permission to archive
   * findings from their accounts.
   *
   * @returns Success
   *
   * @throws {@link Detector.ArchiveFindingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  archiveFindings(
    request: Detector.ArchiveFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.ArchiveFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/archive"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsArchiveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.ArchiveFindingsError,
      },
      options,
    );
  }

  /**
   * Create Detector
   *
   * @remarks
   * Creates a single GuardDuty detector. A detector is a resource that represents the GuardDuty
   * service. To start using GuardDuty, you must create a detector in each Region where you enable
   * the service. You can have only one detector per account per Region. All data sources are
   * enabled in a new detector by default. When you don't specify any features, with an exception to
   * RUNTIME_MONITORING, all the optional features are enabled by default. When you specify some of
   * the features, any feature that is not specified in the API call gets enabled by default, with
   * an exception to RUNTIME_MONITORING. Specifying both EKS Runtime Monitoring
   * (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You
   * can add only one of these two features because Runtime Monitoring already includes the threat
   * detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might
   * be regional differences because some data sources might not be available in all the Amazon Web
   * Services Regions where GuardDuty is presently supported. For more information, see Regions and
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.CreateDetectorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDetector(
    request: Detector.CreateDetectorRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateDetectorResponse, Detector.CreateDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => detectorRequestSchema)) },
      },
      {
        success: { kind: "json", schema: createDetectorResponseSchema },
        errorFactory: Detector.CreateDetectorError,
      },
      options,
    );
  }

  /**
   * Create Filter
   *
   * @remarks
   * Creates a filter using the specified finding criteria. The maximum number of saved filters per
   * Amazon Web Services account per Region is 100. For more information, see Quotas for GuardDuty.
   *
   * @returns Success
   *
   * @throws {@link Detector.CreateFilterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFilter(
    request: Detector.CreateFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateFilterResponse, Detector.CreateFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFilterRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFilterResponseSchema },
        errorFactory: Detector.CreateFilterError,
      },
      options,
    );
  }

  /**
   * Create IPSet
   *
   * @remarks
   * Creates a new IPSet, which is called a trusted IP list in the console user interface. An IPSet
   * is a list of IP addresses that are trusted for secure communication with Amazon Web Services
   * infrastructure and applications. GuardDuty doesn't generate findings for IP addresses that are
   * included in IPSets. Only users from the administrator account can use this operation.
   *
   * @returns Success
   *
   * @throws {@link Detector.CreateIpSetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createIpSet(
    request: Detector.CreateIpSetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateIpSetResponse, Detector.CreateIpSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorIpsetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createIpSetResponseSchema },
        errorFactory: Detector.CreateIpSetError,
      },
      options,
    );
  }

  /**
   * Create Members
   *
   * @remarks
   * Creates member accounts of the current Amazon Web Services account by specifying a list of
   * Amazon Web Services account IDs. This step is a prerequisite for managing the associated member
   * accounts either by invitation or through an organization. As a delegated administrator, using
   * CreateMembers will enable GuardDuty in the added member accounts, with the exception of the
   * organization delegated administrator account. A delegated administrator must enable GuardDuty
   * prior to being added as a member. When you use CreateMembers as an Organizations delegated
   * administrator, GuardDuty applies your organization's auto-enable settings to the member
   * accounts in this request, irrespective of the accounts being new or existing members. For more
   * information about the existing auto-enable settings for your organization, see
   * DescribeOrganizationConfiguration. If you disassociate a member account that was added by
   * invitation, the member account details obtained from this API, including the associated email
   * addresses, will be retained. This is done so that the delegated administrator can invoke the
   * InviteMembers API without the need to invoke the CreateMembers API again. To remove the details
   * associa
   *
   * @returns Success
   *
   * @throws {@link Detector.CreateMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMembers(
    request: Detector.CreateMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateMembersResponse, Detector.CreateMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createMembersResponseSchema },
        errorFactory: Detector.CreateMembersError,
      },
      options,
    );
  }

  /**
   * Create Publishing Destination
   *
   * @remarks
   * Creates a publishing destination where you can export your GuardDuty findings. Before you start
   * exporting the findings, the destination resource must exist.
   *
   * @returns Success
   *
   * @throws {@link Detector.CreatePublishingDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createPublishingDestination(
    request: Detector.CreatePublishingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<CreatePublishingDestinationResponse, Detector.CreatePublishingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorPublishingDestinationRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createPublishingDestinationResponseSchema },
        errorFactory: Detector.CreatePublishingDestinationError,
      },
      options,
    );
  }

  /**
   * Create Sample Findings
   *
   * @remarks
   * Generates sample findings of types specified by the list of finding types. If 'NULL' is
   * specified for findingTypes, the API generates sample findings of all supported finding types.
   *
   * @returns Success
   *
   * @throws {@link Detector.CreateSampleFindingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSampleFindings(
    request: Detector.CreateSampleFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.CreateSampleFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/create"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.CreateSampleFindingsError,
      },
      options,
    );
  }

  /**
   * Create Threat Intel Set
   *
   * @remarks
   * Creates a new ThreatIntelSet. ThreatIntelSets consist of known malicious IP addresses.
   * GuardDuty generates findings based on ThreatIntelSets. Only users of the administrator account
   * can use this operation.
   *
   * @returns Success
   *
   * @throws {@link Detector.CreateThreatIntelSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createThreatIntelSet(
    request: Detector.CreateThreatIntelSetRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateThreatIntelSetResponse, Detector.CreateThreatIntelSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorThreatintelsetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createThreatIntelSetResponseSchema },
        errorFactory: Detector.CreateThreatIntelSetError,
      },
      options,
    );
  }

  /**
   * Delete Detector
   *
   * @remarks
   * Deletes an Amazon GuardDuty detector that is specified by the detector ID.
   *
   * @returns Success
   *
   * @throws {@link Detector.DeleteDetectorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDetector(
    request: Detector.DeleteDetectorRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DeleteDetectorError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DeleteDetectorError,
      },
      options,
    );
  }

  /**
   * Delete Filter
   *
   * @remarks
   * Deletes the filter specified by the filter name.
   *
   * @returns Success
   *
   * @throws {@link Detector.DeleteFilterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFilter(
    request: Detector.DeleteFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DeleteFilterError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter/{FilterName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "FilterName", value: request.filterName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DeleteFilterError,
      },
      options,
    );
  }

  /**
   * Delete IPSet
   *
   * @remarks
   * Deletes the IPSet specified by the ipSetId. IPSets are called trusted IP lists in the console
   * user interface.
   *
   * @returns Success
   *
   * @throws {@link Detector.DeleteIpSetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteIpSet(
    request: Detector.DeleteIpSetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DeleteIpSetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset/{IpSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "IpSetId", value: request.ipSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DeleteIpSetError,
      },
      options,
    );
  }

  /**
   * Delete Members
   *
   * @remarks
   * Deletes GuardDuty member accounts (to the current GuardDuty administrator account) specified by
   * the account IDs. With autoEnableOrganizationMembers configuration for your organization set to
   * ALL, you'll receive an error if you attempt to disable GuardDuty for a member account in your
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Detector.DeleteMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteMembers(
    request: Detector.DeleteMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteMembersResponse, Detector.DeleteMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/delete"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteMembersResponseSchema },
        errorFactory: Detector.DeleteMembersError,
      },
      options,
    );
  }

  /**
   * Delete Publishing Destination
   *
   * @remarks
   * Deletes the publishing definition with the specified destinationId.
   *
   * @returns Success
   *
   * @throws {@link Detector.DeletePublishingDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deletePublishingDestination(
    request: Detector.DeletePublishingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DeletePublishingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination/{DestinationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "DestinationId", value: request.destinationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DeletePublishingDestinationError,
      },
      options,
    );
  }

  /**
   * Delete Threat Intel Set
   *
   * @remarks
   * Deletes the ThreatIntelSet specified by the ThreatIntelSet ID.
   *
   * @returns Success
   *
   * @throws {@link Detector.DeleteThreatIntelSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteThreatIntelSet(
    request: Detector.DeleteThreatIntelSetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DeleteThreatIntelSetError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset/{ThreatIntelSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatIntelSetId", value: request.threatIntelSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DeleteThreatIntelSetError,
      },
      options,
    );
  }

  /**
   * Describe Malware Scans
   *
   * @remarks
   * Returns a list of malware scans. Each member account can view the malware scans for their own
   * accounts. An administrator can view the malware scans for all the member accounts. There might
   * be regional differences because some data sources might not be available in all the Amazon Web
   * Services Regions where GuardDuty is presently supported. For more information, see Regions and
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.DescribeMalwareScansError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeMalwareScans(
    request: Detector.DescribeMalwareScansRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeMalwareScansResponse, Detector.DescribeMalwareScansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/malware-scans"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMalwareScansRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeMalwareScansResponseSchema },
        errorFactory: Detector.DescribeMalwareScansError,
      },
      options,
    );
  }

  /**
   * Describe Organization Configuration
   *
   * @remarks
   * Returns information about the account selected as the delegated administrator for GuardDuty.
   * There might be regional differences because some data sources might not be available in all the
   * Amazon Web Services Regions where GuardDuty is presently supported. For more information, see
   * Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.DescribeOrganizationConfiguration2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOrganizationConfiguration2(
    request: Detector.DescribeOrganizationConfiguration2Request,
    options?: RequestOptions,
  ): ApiPromise<DescribeOrganizationConfigurationResponse, Detector.DescribeOrganizationConfiguration2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/admin"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describeOrganizationConfigurationResponseSchema },
        errorFactory: Detector.DescribeOrganizationConfiguration2Error,
      },
      options,
    );
  }

  /**
   * Describe Publishing Destination
   *
   * @remarks
   * Returns information about the publishing destination specified by the provided destinationId.
   *
   * @returns Success
   *
   * @throws {@link Detector.DescribePublishingDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePublishingDestination(
    request: Detector.DescribePublishingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribePublishingDestinationResponse, Detector.DescribePublishingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination/{DestinationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "DestinationId", value: request.destinationId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: describePublishingDestinationResponseSchema },
        errorFactory: Detector.DescribePublishingDestinationError,
      },
      options,
    );
  }

  /**
   * Disassociate From Administrator Account
   *
   * @remarks
   * Disassociates the current GuardDuty member account from its administrator account. When you
   * disassociate an invited member from a GuardDuty delegated administrator, the member account
   * details obtained from the CreateMembers API, including the associated email addresses, are
   * retained. This is done so that the delegated administrator can invoke the InviteMembers API
   * without the need to invoke the CreateMembers API again. To remove the details associated with a
   * member account, the delegated administrator must invoke the DeleteMembers API. With
   * autoEnableOrganizationMembers configuration for your organization set to ALL, you'll receive an
   * error if you attempt to disable GuardDuty in a member account.
   *
   * @returns Success
   *
   * @throws {@link Detector.DisassociateFromAdministratorAccount2Error} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateFromAdministratorAccount2(
    request: Detector.DisassociateFromAdministratorAccount2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DisassociateFromAdministratorAccount2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/administrator/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DisassociateFromAdministratorAccount2Error,
      },
      options,
    );
  }

  /**
   * Disassociate From Master Account
   *
   * @remarks
   * Disassociates the current GuardDuty member account from its administrator account. When you
   * disassociate an invited member from a GuardDuty delegated administrator, the member account
   * details obtained from the CreateMembers API, including the associated email addresses, are
   * retained. This is done so that the delegated administrator can invoke the InviteMembers API
   * without the need to invoke the CreateMembers API again. To remove the details associated with a
   * member account, the delegated administrator must invoke the DeleteMembers API.
   *
   * @returns Success
   *
   * @throws {@link Detector.DisassociateFromMasterAccountError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  disassociateFromMasterAccount(
    request: Detector.DisassociateFromMasterAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.DisassociateFromMasterAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/master/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.DisassociateFromMasterAccountError,
      },
      options,
    );
  }

  /**
   * Disassociate Members
   *
   * @remarks
   * Disassociates GuardDuty member accounts (from the current administrator account) specified by
   * the account IDs. When you disassociate an invited member from a GuardDuty delegated
   * administrator, the member account details obtained from the CreateMembers API, including the
   * associated email addresses, are retained. This is done so that the delegated administrator can
   * invoke the InviteMembers API without the need to invoke the CreateMembers API again. To remove
   * the details associated with a member account, the delegated administrator must invoke the
   * DeleteMembers API. With autoEnableOrganizationMembers configuration for your organization set
   * to ALL, you'll receive an error if you attempt to disassociate a member account before removing
   * them from your organization. If you disassociate a member account that was added by invitation,
   * the member account details obtained from this API, including the associated email addresses,
   * will be retained. This is done so that the delegated administrator can invoke the InviteMembers
   * API without the need to invoke the CreateMembers API again. To remove the details associated
   * with a member account, the delegated administrator must invoke the DeleteMembers
   *
   * @returns Success
   *
   * @throws {@link Detector.DisassociateMembersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMembers(
    request: Detector.DisassociateMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<DisassociateMembersResponse, Detector.DisassociateMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateMembersResponseSchema },
        errorFactory: Detector.DisassociateMembersError,
      },
      options,
    );
  }

  /**
   * Get Administrator Account
   *
   * @remarks
   * Provides the details of the GuardDuty administrator account associated with the current
   * GuardDuty member account. Based on the type of account that runs this API, the following list
   * shows how the API behavior varies: When the GuardDuty administrator account runs this API, it
   * will return success (HTTP 200) but no content. When a member account runs this API, it will
   * return the details of the GuardDuty administrator account that is associated with this calling
   * member account. When an individual account (not associated with an organization) runs this API,
   * it will return success (HTTP 200) but no content.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetAdministratorAccount2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAdministratorAccount2(
    request: Detector.GetAdministratorAccount2Request,
    options?: RequestOptions,
  ): ApiPromise<GetAdministratorAccountResponse, Detector.GetAdministratorAccount2Error> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/administrator"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getAdministratorAccountResponseSchema },
        errorFactory: Detector.GetAdministratorAccount2Error,
      },
      options,
    );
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
   * @throws {@link Detector.GetCoverageStatisticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCoverageStatistics(
    request: Detector.GetCoverageStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetCoverageStatisticsResponse, Detector.GetCoverageStatisticsError> {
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
        errorFactory: Detector.GetCoverageStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Detector
   *
   * @remarks
   * Retrieves a GuardDuty detector specified by the detectorId. There might be regional differences
   * because some data sources might not be available in all the Amazon Web Services Regions where
   * GuardDuty is presently supported. For more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetDetectorError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDetector(
    request: Detector.GetDetectorRequest,
    options?: RequestOptions,
  ): ApiPromise<GetDetectorResponse, Detector.GetDetectorError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDetectorResponseSchema },
        errorFactory: Detector.GetDetectorError,
      },
      options,
    );
  }

  /**
   * Get Filter
   *
   * @remarks
   * Returns the details of the filter specified by the filter name.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetFilterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFilter(
    request: Detector.GetFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFilterResponse, Detector.GetFilterError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter/{FilterName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "FilterName", value: request.filterName, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getFilterResponseSchema },
        errorFactory: Detector.GetFilterError,
      },
      options,
    );
  }

  /**
   * Get Findings
   *
   * @remarks
   * Describes Amazon GuardDuty findings specified by finding IDs.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetFindingsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindings(
    request: Detector.GetFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFindingsResponse, Detector.GetFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFindingsResponseSchema },
        errorFactory: Detector.GetFindingsError,
      },
      options,
    );
  }

  /**
   * Get Findings Statistics
   *
   * @remarks
   * Lists GuardDuty findings statistics for the specified detector ID. You must provide either
   * findingStatisticTypes or groupBy parameter, and not both. You can use the maxResults and
   * orderBy parameters only when using groupBy. There might be regional differences because some
   * flags might not be available in all the Regions where GuardDuty is currently supported. For
   * more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetFindingsStatisticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingsStatistics(
    request: Detector.GetFindingsStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetFindingsStatisticsResponse, Detector.GetFindingsStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/statistics"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsStatisticsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFindingsStatisticsResponseSchema },
        errorFactory: Detector.GetFindingsStatisticsError,
      },
      options,
    );
  }

  /**
   * Get IPSet
   *
   * @remarks
   * Retrieves the IPSet specified by the ipSetId.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetIpSetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getIpSet(
    request: Detector.GetIpSetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetIpSetResponse, Detector.GetIpSetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset/{IpSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "IpSetId", value: request.ipSetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getIpSetResponseSchema },
        errorFactory: Detector.GetIpSetError,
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
   * @throws {@link Detector.GetMalwareScanSettingsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMalwareScanSettings(
    request: Detector.GetMalwareScanSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMalwareScanSettingsResponse, Detector.GetMalwareScanSettingsError> {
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
        errorFactory: Detector.GetMalwareScanSettingsError,
      },
      options,
    );
  }

  /**
   * Get Master Account
   *
   * @remarks
   * Provides the details for the GuardDuty administrator account associated with the current
   * GuardDuty member account.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetMasterAccountError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   *
   * @deprecated
   */
  getMasterAccount(
    request: Detector.GetMasterAccountRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMasterAccountResponse, Detector.GetMasterAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/master"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getMasterAccountResponseSchema },
        errorFactory: Detector.GetMasterAccountError,
      },
      options,
    );
  }

  /**
   * Get Member Detectors
   *
   * @remarks
   * Describes which data sources are enabled for the member account's detector. There might be
   * regional differences because some data sources might not be available in all the Amazon Web
   * Services Regions where GuardDuty is presently supported. For more information, see Regions and
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetMemberDetectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMemberDetectors(
    request: Detector.GetMemberDetectorsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMemberDetectorsResponse, Detector.GetMemberDetectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/detector/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDetectorGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMemberDetectorsResponseSchema },
        errorFactory: Detector.GetMemberDetectorsError,
      },
      options,
    );
  }

  /**
   * Get Members
   *
   * @remarks
   * Retrieves GuardDuty member accounts (of the current GuardDuty administrator account) specified
   * by the account IDs.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetMembersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMembers(
    request: Detector.GetMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<GetMembersResponse, Detector.GetMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/get"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMembersResponseSchema },
        errorFactory: Detector.GetMembersError,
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
   * @throws {@link Detector.GetRemainingFreeTrialDaysError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRemainingFreeTrialDays(
    request: Detector.GetRemainingFreeTrialDaysRequest,
    options?: RequestOptions,
  ): ApiPromise<GetRemainingFreeTrialDaysResponse, Detector.GetRemainingFreeTrialDaysError> {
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
        errorFactory: Detector.GetRemainingFreeTrialDaysError,
      },
      options,
    );
  }

  /**
   * Get Threat Intel Set
   *
   * @remarks
   * Retrieves the ThreatIntelSet that is specified by the ThreatIntelSet ID.
   *
   * @returns Success
   *
   * @throws {@link Detector.GetThreatIntelSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getThreatIntelSet(
    request: Detector.GetThreatIntelSetRequest,
    options?: RequestOptions,
  ): ApiPromise<GetThreatIntelSetResponse, Detector.GetThreatIntelSetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset/{ThreatIntelSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatIntelSetId", value: request.threatIntelSetId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getThreatIntelSetResponseSchema },
        errorFactory: Detector.GetThreatIntelSetError,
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
   * @throws {@link Detector.GetUsageStatisticsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getUsageStatistics(
    request: Detector.GetUsageStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<GetUsageStatisticsResponse, Detector.GetUsageStatisticsError> {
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
        errorFactory: Detector.GetUsageStatisticsError,
      },
      options,
    );
  }

  /**
   * Invite Members
   *
   * @remarks
   * Invites Amazon Web Services accounts to become members of an organization administered by the
   * Amazon Web Services account that invokes this API. If you are using Amazon Web Services
   * Organizations to manage your GuardDuty environment, this step is not needed. For more
   * information, see Managing accounts with organizations. To invite Amazon Web Services accounts,
   * the first step is to ensure that GuardDuty has been enabled in the potential member accounts.
   * You can now invoke this API to add accounts by invitation. The invited accounts can either
   * accept or decline the invitation from their GuardDuty accounts. Each invited Amazon Web
   * Services account can choose to accept the invitation from only one Amazon Web Services account.
   * For more information, see Managing GuardDuty accounts by invitation. After the invite has been
   * accepted and you choose to disassociate a member account (by using DisassociateMembers) from
   * your account, the details of the member account obtained by invoking CreateMembers, including
   * the associated email addresses, will be retained. This is done so that you can invoke
   * InviteMembers without the need to invoke CreateMembers again. To remove the details associated
   * with
   *
   * @returns Success
   *
   * @throws {@link Detector.InviteMembersError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  inviteMembers(
    request: Detector.InviteMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<InviteMembersResponse, Detector.InviteMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/invite"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberInviteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: inviteMembersResponseSchema },
        errorFactory: Detector.InviteMembersError,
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
   * @throws {@link Detector.ListCoverageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoverage(
    request: Detector.ListCoverageRequest,
    options?: RequestOptions,
  ): ApiPromise<ListCoverageResponse, Detector.ListCoverageError> {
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
        errorFactory: Detector.ListCoverageError,
      },
      options,
    );
  }

  /**
   * List Detectors
   *
   * @remarks
   * Lists detectorIds of all the existing Amazon GuardDuty detector resources.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListDetectorsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDetectors(
    request: Detector.ListDetectorsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDetectorsResponse, Detector.ListDetectorsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listDetectorsResponseSchema },
        errorFactory: Detector.ListDetectorsError,
      },
      options,
    );
  }

  /**
   * List Filters
   *
   * @remarks
   * Returns a paginated list of the current filters.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListFiltersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFilters(
    request: Detector.ListFiltersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFiltersResponse, Detector.ListFiltersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listFiltersResponseSchema },
        errorFactory: Detector.ListFiltersError,
      },
      options,
    );
  }

  /**
   * List Findings
   *
   * @remarks
   * Lists GuardDuty findings for the specified detector ID. There might be regional differences
   * because some flags might not be available in all the Regions where GuardDuty is currently
   * supported. For more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListFindingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindings(
    request: Detector.ListFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListFindingsResponse, Detector.ListFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listFindingsResponseSchema },
        errorFactory: Detector.ListFindingsError,
      },
      options,
    );
  }

  /**
   * List IPSets
   *
   * @remarks
   * Lists the IPSets of the GuardDuty service specified by the detector ID. If you use this
   * operation from a member account, the IPSets returned are the IPSets from the associated
   * administrator account.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListIpSetsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIpSets(
    request: Detector.ListIpSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListIpSetsResponse, Detector.ListIpSetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listIpSetsResponseSchema },
        errorFactory: Detector.ListIpSetsError,
      },
      options,
    );
  }

  /**
   * List Members
   *
   * @remarks
   * Lists details about all member accounts for the current GuardDuty administrator account.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListMembersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMembers(
    request: Detector.ListMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListMembersResponse, Detector.ListMembersError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "onlyAssociated", value: request.onlyAssociated, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listMembersResponseSchema },
        errorFactory: Detector.ListMembersError,
      },
      options,
    );
  }

  /**
   * List Publishing Destinations
   *
   * @remarks
   * Returns a list of publishing destinations associated with the specified detectorId.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListPublishingDestinationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPublishingDestinations(
    request: Detector.ListPublishingDestinationsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListPublishingDestinationsResponse, Detector.ListPublishingDestinationsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listPublishingDestinationsResponseSchema },
        errorFactory: Detector.ListPublishingDestinationsError,
      },
      options,
    );
  }

  /**
   * List Threat Intel Sets
   *
   * @remarks
   * Lists the ThreatIntelSets of the GuardDuty service specified by the detector ID. If you use
   * this operation from a member account, the ThreatIntelSets associated with the administrator
   * account are returned.
   *
   * @returns Success
   *
   * @throws {@link Detector.ListThreatIntelSetsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listThreatIntelSets(
    request: Detector.ListThreatIntelSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListThreatIntelSetsResponse, Detector.ListThreatIntelSetsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listThreatIntelSetsResponseSchema },
        errorFactory: Detector.ListThreatIntelSetsError,
      },
      options,
    );
  }

  /**
   * Start Monitoring Members
   *
   * @remarks
   * Turns on GuardDuty monitoring of the specified member accounts. Use this operation to restart
   * monitoring of accounts that you stopped monitoring with the StopMonitoringMembers operation.
   *
   * @returns Success
   *
   * @throws {@link Detector.StartMonitoringMembersError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startMonitoringMembers(
    request: Detector.StartMonitoringMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<StartMonitoringMembersResponse, Detector.StartMonitoringMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/start"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startMonitoringMembersResponseSchema },
        errorFactory: Detector.StartMonitoringMembersError,
      },
      options,
    );
  }

  /**
   * Stop Monitoring Members
   *
   * @remarks
   * Stops GuardDuty monitoring for the specified member accounts. Use the StartMonitoringMembers
   * operation to restart monitoring for those accounts. With autoEnableOrganizationMembers
   * configuration for your organization set to ALL, you'll receive an error if you attempt to stop
   * monitoring the member accounts in your organization.
   *
   * @returns Success
   *
   * @throws {@link Detector.StopMonitoringMembersError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopMonitoringMembers(
    request: Detector.StopMonitoringMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<StopMonitoringMembersResponse, Detector.StopMonitoringMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/stop"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: stopMonitoringMembersResponseSchema },
        errorFactory: Detector.StopMonitoringMembersError,
      },
      options,
    );
  }

  /**
   * Unarchive Findings
   *
   * @remarks
   * Unarchives GuardDuty findings specified by the findingIds.
   *
   * @returns Success
   *
   * @throws {@link Detector.UnarchiveFindingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unarchiveFindings(
    request: Detector.UnarchiveFindingsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UnarchiveFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/unarchive"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsUnarchiveRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UnarchiveFindingsError,
      },
      options,
    );
  }

  /**
   * Update Detector
   *
   * @remarks
   * Updates the GuardDuty detector specified by the detector ID. Specifying both EKS Runtime
   * Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an
   * error. You can add only one of these two features because Runtime Monitoring already includes
   * the threat detection for Amazon EKS resources. For more information, see Runtime Monitoring.
   * There might be regional differences because some data sources might not be available in all the
   * Amazon Web Services Regions where GuardDuty is presently supported. For more information, see
   * Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateDetectorError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDetector(
    request: Detector.UpdateDetectorRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdateDetectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorRequestUpdateDetectorSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UpdateDetectorError,
      },
      options,
    );
  }

  /**
   * Update Filter
   *
   * @remarks
   * Updates the filter specified by the filter name.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateFilterError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFilter(
    request: Detector.UpdateFilterRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateFilterResponse, Detector.UpdateFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/filter/{FilterName}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "FilterName", value: request.filterName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFilterRequestUpdateFilterSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFilterResponseSchema },
        errorFactory: Detector.UpdateFilterError,
      },
      options,
    );
  }

  /**
   * Update Findings Feedback
   *
   * @remarks
   * Marks the specified GuardDuty findings as useful or not useful.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateFindingsFeedbackError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFindingsFeedback(
    request: Detector.UpdateFindingsFeedbackRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdateFindingsFeedbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/findings/feedback"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorFindingsFeedbackRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UpdateFindingsFeedbackError,
      },
      options,
    );
  }

  /**
   * Update IPSet
   *
   * @remarks
   * Updates the IPSet specified by the IPSet ID.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateIpSetError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateIpSet(
    request: Detector.UpdateIpSetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdateIpSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/ipset/{IpSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "IpSetId", value: request.ipSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorIpsetRequestUpdateIpSetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UpdateIpSetError,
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
   * @throws {@link Detector.UpdateMalwareScanSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMalwareScanSettings(
    request: Detector.UpdateMalwareScanSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdateMalwareScanSettingsError> {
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
        errorFactory: Detector.UpdateMalwareScanSettingsError,
      },
      options,
    );
  }

  /**
   * Update Member Detectors
   *
   * @remarks
   * Contains information on member accounts to be updated. Specifying both EKS Runtime Monitoring
   * (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will cause an error. You
   * can add only one of these two features because Runtime Monitoring already includes the threat
   * detection for Amazon EKS resources. For more information, see Runtime Monitoring. There might
   * be regional differences because some data sources might not be available in all the Amazon Web
   * Services Regions where GuardDuty is presently supported. For more information, see Regions and
   * endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateMemberDetectorsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateMemberDetectors(
    request: Detector.UpdateMemberDetectorsRequest,
    options?: RequestOptions,
  ): ApiPromise<UpdateMemberDetectorsResponse, Detector.UpdateMemberDetectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/member/detector/update"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorMemberDetectorUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateMemberDetectorsResponseSchema },
        errorFactory: Detector.UpdateMemberDetectorsError,
      },
      options,
    );
  }

  /**
   * Update Organization Configuration
   *
   * @remarks
   * Configures the delegated administrator account with the provided values. You must provide a
   * value for either autoEnableOrganizationMembers or autoEnable, but not both. Specifying both EKS
   * Runtime Monitoring (EKS_RUNTIME_MONITORING) and Runtime Monitoring (RUNTIME_MONITORING) will
   * cause an error. You can add only one of these two features because Runtime Monitoring already
   * includes the threat detection for Amazon EKS resources. For more information, see Runtime
   * Monitoring. There might be regional differences because some data sources might not be
   * available in all the Amazon Web Services Regions where GuardDuty is presently supported. For
   * more information, see Regions and endpoints.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateOrganizationConfiguration2Error} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateOrganizationConfiguration2(
    request: Detector.UpdateOrganizationConfiguration2Request,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdateOrganizationConfiguration2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/admin"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "DetectorId", value: request.detectorId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorAdminRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UpdateOrganizationConfiguration2Error,
      },
      options,
    );
  }

  /**
   * Update Publishing Destination
   *
   * @remarks
   * Updates information about the publishing destination specified by the destinationId.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdatePublishingDestinationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updatePublishingDestination(
    request: Detector.UpdatePublishingDestinationRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdatePublishingDestinationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/publishingDestination/{DestinationId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "DestinationId", value: request.destinationId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(
            s.lazy(() => detectorPublishingDestinationRequestUpdatePublishingDestinationSchema),
          ),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UpdatePublishingDestinationError,
      },
      options,
    );
  }

  /**
   * Update Threat Intel Set
   *
   * @remarks
   * Updates the ThreatIntelSet specified by the ThreatIntelSet ID.
   *
   * @returns Success
   *
   * @throws {@link Detector.UpdateThreatIntelSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonGuarddutyError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateThreatIntelSet(
    request: Detector.UpdateThreatIntelSetRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Detector.UpdateThreatIntelSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/detector/{DetectorId}/threatintelset/{ThreatIntelSetId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "DetectorId", value: request.detectorId, schema: s.string() },
          { name: "ThreatIntelSetId", value: request.threatIntelSetId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => detectorThreatintelsetRequestUpdateThreatIntelSetSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Detector.UpdateThreatIntelSetError,
      },
      options,
    );
  }
}

export namespace Detector {
  export type AcceptAdministratorInvitation2Request = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
    body?: DetectorAdministratorRequest;
  };

  export class AcceptAdministratorInvitation2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptAdministratorInvitation2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type AcceptInvitationRequest = {
    /**
     * The unique ID of the detector of the GuardDuty member account. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMasterRequest;
  };

  export class AcceptInvitationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptInvitationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ArchiveFindingsRequest = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose findings you want to
     * archive. To find the detectorId in the current Region, see the Settings page in the GuardDuty
     * console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsArchiveRequest;
  };

  export class ArchiveFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ArchiveFindingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateDetectorRequest = {
    body?: DetectorRequest;
  };

  export class CreateDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDetectorError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateFilterRequest = {
    /**
     * The detector ID associated with the GuardDuty account for which you want to create a filter.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFilterRequest;
  };

  export class CreateFilterError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFilterError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateIpSetRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to create an IPSet.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorIpsetRequest;
  };

  export class CreateIpSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateIpSetError> = [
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

  export type CreateMembersRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to associate member
     * accounts. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberRequest;
  };

  export class CreateMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreatePublishingDestinationRequest = {
    /**
     * The ID of the GuardDuty detector associated with the publishing destination. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorPublishingDestinationRequest;
  };

  export class CreatePublishingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreatePublishingDestinationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateSampleFindingsRequest = {
    /**
     * The ID of the detector for which you need to create sample findings. To find the detectorId
     * in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsCreateRequest;
  };

  export class CreateSampleFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSampleFindingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type CreateThreatIntelSetRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account for which you want to create a
     * threatIntelSet. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorThreatintelsetRequest;
  };

  export class CreateThreatIntelSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateThreatIntelSetError> = [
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

  export type DeleteDetectorRequest = {
    /**
     * The unique ID of the detector that you want to delete. To find the detectorId in the current
     * Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
  };

  export class DeleteDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDetectorError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteFilterRequest = {
    /**
     * The unique ID of the detector that is associated with the filter. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /** The name of the filter that you want to delete. */
    filterName: string;
  };

  export class DeleteFilterError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFilterError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteIpSetRequest = {
    /**
     * The unique ID of the detector associated with the IPSet. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /** The unique ID of the IPSet to delete. */
    ipSetId: string;
  };

  export class DeleteIpSetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteIpSetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteMembersRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account whose members you want to delete. To
     * find the detectorId in the current Region, see the Settings page in the GuardDuty console, or
     * run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberDeleteRequest;
  };

  export class DeleteMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeletePublishingDestinationRequest = {
    /**
     * The unique ID of the detector associated with the publishing destination to delete. To find
     * the detectorId in the current Region, see the Settings page in the GuardDuty console, or run
     * the ListDetectors API.
     */
    detectorId: string;
    /** The ID of the publishing destination to delete. */
    destinationId: string;
  };

  export class DeletePublishingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeletePublishingDestinationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DeleteThreatIntelSetRequest = {
    /**
     * The unique ID of the detector that is associated with the threatIntelSet. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID of the threatIntelSet that you want to delete. */
    threatIntelSetId: string;
  };

  export class DeleteThreatIntelSetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteThreatIntelSetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DescribeMalwareScansRequest = {
    /**
     * The unique ID of the detector that the request is associated with. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    body?: DetectorMalwareScansRequest;
  };

  export class DescribeMalwareScansError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMalwareScansError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DescribeOrganizationConfiguration2Request = {
    /**
     * The detector ID of the delegated administrator for which you need to retrieve the
     * information. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class DescribeOrganizationConfiguration2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationConfiguration2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DescribePublishingDestinationRequest = {
    /**
     * The unique ID of the detector associated with the publishing destination to retrieve. To find
     * the detectorId in the current Region, see the Settings page in the GuardDuty console, or run
     * the ListDetectors API.
     */
    detectorId: string;
    /** The ID of the publishing destination to retrieve. */
    destinationId: string;
  };

  export class DescribePublishingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePublishingDestinationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateFromAdministratorAccount2Request = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
  };

  export class DisassociateFromAdministratorAccount2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateFromAdministratorAccount2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateFromMasterAccountRequest = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
  };

  export class DisassociateFromMasterAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateFromMasterAccountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type DisassociateMembersRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account whose members you want to disassociate
     * from the administrator account.
     */
    detectorId: string;
    body?: DetectorMemberDisassociateRequest;
  };

  export class DisassociateMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetAdministratorAccount2Request = {
    /** The unique ID of the detector of the GuardDuty member account. */
    detectorId: string;
  };

  export class GetAdministratorAccount2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAdministratorAccount2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetCoverageStatisticsRequest = {
    /**
     * The unique ID of the GuardDuty detector. To find the detectorId in the current Region, see
     * the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorCoverageStatisticsRequest;
  };

  export class GetCoverageStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCoverageStatisticsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetDetectorRequest = {
    /**
     * The unique ID of the detector that you want to get. To find the detectorId in the current
     * Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
  };

  export class GetDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDetectorError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetFilterRequest = {
    /**
     * The unique ID of the detector that is associated with this filter. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /** The name of the filter you want to get. */
    filterName: string;
  };

  export class GetFilterError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFilterError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetFindingsRequest = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose findings you want to
     * retrieve. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsGetRequest;
  };

  export class GetFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetFindingsStatisticsRequest = {
    /**
     * The ID of the detector whose findings statistics you want to retrieve. To find the detectorId
     * in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsStatisticsRequest;
  };

  export class GetFindingsStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsStatisticsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetIpSetRequest = {
    /**
     * The unique ID of the detector that is associated with the IPSet. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /** The unique ID of the IPSet to retrieve. */
    ipSetId: string;
  };

  export class GetIpSetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetIpSetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMalwareScanSettingsRequest = {
    /**
     * The unique ID of the detector that is associated with this scan. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
  };

  export class GetMalwareScanSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMalwareScanSettingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMasterAccountRequest = {
    /**
     * The unique ID of the detector of the GuardDuty member account. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
  };

  export class GetMasterAccountError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMasterAccountError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMemberDetectorsRequest = {
    /**
     * The detector ID for the administrator account. To find the detectorId in the current Region,
     * see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberDetectorGetRequest;
  };

  export class GetMemberDetectorsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMemberDetectorsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetMembersRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account whose members you want to retrieve. To
     * find the detectorId in the current Region, see the Settings page in the GuardDuty console, or
     * run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberGetRequest;
  };

  export class GetMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetRemainingFreeTrialDaysRequest = {
    /**
     * The unique ID of the detector of the GuardDuty member account. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFreeTrialDaysRemainingRequest;
  };

  export class GetRemainingFreeTrialDaysError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRemainingFreeTrialDaysError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetThreatIntelSetRequest = {
    /**
     * The unique ID of the detector that is associated with the threatIntelSet. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The unique ID of the threatIntelSet that you want to get. */
    threatIntelSetId: string;
  };

  export class GetThreatIntelSetError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetThreatIntelSetError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type GetUsageStatisticsRequest = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose usage statistics you want
     * to retrieve. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorUsageStatisticsRequest;
  };

  export class GetUsageStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetUsageStatisticsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type InviteMembersRequest = {
    /**
     * The unique ID of the detector of the GuardDuty account with which you want to invite members.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberInviteRequest;
  };

  export class InviteMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<InviteMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListCoverageRequest = {
    /**
     * The unique ID of the detector whose coverage details you want to retrieve. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    body?: DetectorCoverageRequest;
  };

  export class ListCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoverageError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListDetectorsRequest = {
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response. The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListDetectorsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDetectorsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListFiltersRequest = {
    /**
     * The unique ID of the detector that is associated with the filter. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response. The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListFiltersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFiltersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListFindingsRequest = {
    /**
     * The ID of the detector that specifies the GuardDuty service whose findings you want to list.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsRequest;
  };

  export class ListFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListIpSetsRequest = {
    /**
     * The unique ID of the detector that is associated with IPSet. To find the detectorId in the
     * current Region, see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items you want in the response.
     * The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
  };

  export class ListIpSetsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIpSetsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListMembersRequest = {
    /**
     * The unique ID of the detector that is associated with the member. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items you want in the response.
     * The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter when paginating results. Set the value of this parameter to null
     * on your first call to the list action. For subsequent calls to the action, fill nextToken in
     * the request with the value of NextToken from the previous response to continue listing data.
     */
    nextToken?: string;
    /**
     * Specifies whether to only return associated members or to return all members (including
     * members who haven't been invited yet or have been disassociated). Member accounts must have
     * been previously associated with the GuardDuty administrator account using Create Members .
     */
    onlyAssociated?: string;
  };

  export class ListMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListPublishingDestinationsRequest = {
    /**
     * The detector ID for which you want to retrieve the publishing destination. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The maximum number of results to return in the response. */
    maxResults?: number;
    /**
     * A token to use for paginating results that are returned in the response. Set the value of
     * this parameter to null for the first request to a list action. For subsequent calls, use the
     * NextToken value returned from the previous request to continue listing results after the
     * first page.
     */
    nextToken?: string;
  };

  export class ListPublishingDestinationsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPublishingDestinationsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type ListThreatIntelSetsRequest = {
    /**
     * The unique ID of the detector that is associated with the threatIntelSet. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /**
     * You can use this parameter to indicate the maximum number of items that you want in the
     * response. The default value is 50. The maximum value is 50.
     */
    maxResults?: number;
    /**
     * You can use this parameter to paginate results in the response. Set the value of this
     * parameter to null on your first call to the list action. For subsequent calls to the action,
     * fill nextToken in the request with the value of NextToken from the previous response to
     * continue listing data.
     */
    nextToken?: string;
  };

  export class ListThreatIntelSetsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListThreatIntelSetsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type StartMonitoringMembersRequest = {
    /**
     * The unique ID of the detector of the GuardDuty administrator account associated with the
     * member accounts to monitor. To find the detectorId in the current Region, see the Settings
     * page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberStartRequest;
  };

  export class StartMonitoringMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartMonitoringMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type StopMonitoringMembersRequest = {
    /**
     * The unique ID of the detector associated with the GuardDuty administrator account that is
     * monitoring member accounts. To find the detectorId in the current Region, see the Settings
     * page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberStopRequest;
  };

  export class StopMonitoringMembersError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopMonitoringMembersError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UnarchiveFindingsRequest = {
    /**
     * The ID of the detector associated with the findings to unarchive. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    body?: DetectorFindingsUnarchiveRequest;
  };

  export class UnarchiveFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnarchiveFindingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateDetectorRequest = {
    /**
     * The unique ID of the detector to update. To find the detectorId in the current Region, see
     * the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorRequestUpdateDetector;
  };

  export class UpdateDetectorError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDetectorError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateFilterRequest = {
    /**
     * The unique ID of the detector that specifies the GuardDuty service where you want to update a
     * filter. To find the detectorId in the current Region, see the Settings page in the GuardDuty
     * console, or run the ListDetectors API.
     */
    detectorId: string;
    /** The name of the filter. */
    filterName: string;
    body?: DetectorFilterRequestUpdateFilter;
  };

  export class UpdateFilterError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFilterError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateFindingsFeedbackRequest = {
    /**
     * The ID of the detector that is associated with the findings for which you want to update the
     * feedback. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorFindingsFeedbackRequest;
  };

  export class UpdateFindingsFeedbackError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFindingsFeedbackError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateIpSetRequest = {
    /**
     * The detectorID that specifies the GuardDuty service whose IPSet you want to update. To find
     * the detectorId in the current Region, see the Settings page in the GuardDuty console, or run
     * the ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that specifies the IPSet that you want to update. */
    ipSetId: string;
    body?: DetectorIpsetRequestUpdateIpSet;
  };

  export class UpdateIpSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateIpSetError> = [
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

  export type UpdateMalwareScanSettingsRequest = {
    /**
     * The unique ID of the detector that specifies the GuardDuty service where you want to update
     * scan settings. To find the detectorId in the current Region, see the Settings page in the
     * GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: GetMalwareScanSettingsResponse;
  };

  export class UpdateMalwareScanSettingsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMalwareScanSettingsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateMemberDetectorsRequest = {
    /**
     * The detector ID of the administrator account. To find the detectorId in the current Region,
     * see the Settings page in the GuardDuty console, or run the ListDetectors API.
     */
    detectorId: string;
    body?: DetectorMemberDetectorUpdateRequest;
  };

  export class UpdateMemberDetectorsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateMemberDetectorsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateOrganizationConfiguration2Request = {
    /**
     * The ID of the detector that configures the delegated administrator. To find the detectorId in
     * the current Region, see the Settings page in the GuardDuty console, or run the ListDetectors
     * API.
     */
    detectorId: string;
    body?: DetectorAdminRequest;
  };

  export class UpdateOrganizationConfiguration2Error extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOrganizationConfiguration2Error> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdatePublishingDestinationRequest = {
    /**
     * The ID of the detector associated with the publishing destinations to update. To find the
     * detectorId in the current Region, see the Settings page in the GuardDuty console, or run the
     * ListDetectors API.
     */
    detectorId: string;
    /** The ID of the publishing destination to update. */
    destinationId: string;
    body?: DetectorPublishingDestinationRequestUpdatePublishingDestination;
  };

  export class UpdatePublishingDestinationError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdatePublishingDestinationError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalServerErrorException",
        decode: { kind: "json", schema: internalServerErrorExceptionSchema },
      },
    ];
  }

  export type UpdateThreatIntelSetRequest = {
    /**
     * The detectorID that specifies the GuardDuty service whose ThreatIntelSet you want to update.
     * To find the detectorId in the current Region, see the Settings page in the GuardDuty console,
     * or run the ListDetectors API.
     */
    detectorId: string;
    /** The unique ID that specifies the ThreatIntelSet that you want to update. */
    threatIntelSetId: string;
    body?: DetectorThreatintelsetRequestUpdateThreatIntelSet;
  };

  export class UpdateThreatIntelSetError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerErrorException", InternalServerErrorException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateThreatIntelSetError> = [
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
}
