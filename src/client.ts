import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Admin } from "./resources/admin.js";
import { AdministratorApi } from "./resources/administrator-api.js";
import { Association } from "./resources/association.js";
import { CustomDetectionRule } from "./resources/custom-detection-rule.js";
import { Detector } from "./resources/detector.js";
import { Filter } from "./resources/filter.js";
import { Findings } from "./resources/findings.js";
import { InvestigationApi } from "./resources/investigation-api.js";
import { InvitationApi } from "./resources/invitation-api.js";
import { Ipset } from "./resources/ipset.js";
import { MalwareProtectionPlan } from "./resources/malware-protection-plan.js";
import { MalwareScanApi } from "./resources/malware-scan-api.js";
import { MasterApi } from "./resources/master-api.js";
import { MemberApi } from "./resources/member-api.js";
import { Operations } from "./resources/operations.js";
import { Publishingdestination } from "./resources/publishingdestination.js";
import { Tags } from "./resources/tags.js";
import { Threatentityset } from "./resources/threatentityset.js";
import { Threatintelset } from "./resources/threatintelset.js";
import { Trustedentityset } from "./resources/trustedentityset.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for Amazon GuardDuty. 5 operation(s).
 */
export class AmazonGuarddutyClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #admin?: Admin;
  #administratorApi?: AdministratorApi;
  #association?: Association;
  #customDetectionRule?: CustomDetectionRule;
  #detector?: Detector;
  #filter?: Filter;
  #findings?: Findings;
  #investigationApi?: InvestigationApi;
  #invitationApi?: InvitationApi;
  #ipset?: Ipset;
  #malwareProtectionPlan?: MalwareProtectionPlan;
  #malwareScanApi?: MalwareScanApi;
  #masterApi?: MasterApi;
  #memberApi?: MemberApi;
  #operations?: Operations;
  #publishingdestination?: Publishingdestination;
  #tags?: Tags;
  #threatentityset?: Threatentityset;
  #threatintelset?: Threatintelset;
  #trustedentityset?: Trustedentityset;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_GUARDDUTY_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonGuarddutyClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get admin(): Admin {
    return (this.#admin ??= new Admin(this.#rawClient, this.#servers, this.#auth));
  }

  get administratorApi(): AdministratorApi {
    return (this.#administratorApi ??= new AdministratorApi(this.#rawClient, this.#servers, this.#auth));
  }

  get association(): Association {
    return (this.#association ??= new Association(this.#rawClient, this.#servers, this.#auth));
  }

  get customDetectionRule(): CustomDetectionRule {
    return (this.#customDetectionRule ??= new CustomDetectionRule(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get detector(): Detector {
    return (this.#detector ??= new Detector(this.#rawClient, this.#servers, this.#auth));
  }

  get filter(): Filter {
    return (this.#filter ??= new Filter(this.#rawClient, this.#servers, this.#auth));
  }

  get findings(): Findings {
    return (this.#findings ??= new Findings(this.#rawClient, this.#servers, this.#auth));
  }

  get investigationApi(): InvestigationApi {
    return (this.#investigationApi ??= new InvestigationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get invitationApi(): InvitationApi {
    return (this.#invitationApi ??= new InvitationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get ipset(): Ipset {
    return (this.#ipset ??= new Ipset(this.#rawClient, this.#servers, this.#auth));
  }

  get malwareProtectionPlan(): MalwareProtectionPlan {
    return (this.#malwareProtectionPlan ??= new MalwareProtectionPlan(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get malwareScanApi(): MalwareScanApi {
    return (this.#malwareScanApi ??= new MalwareScanApi(this.#rawClient, this.#servers, this.#auth));
  }

  get masterApi(): MasterApi {
    return (this.#masterApi ??= new MasterApi(this.#rawClient, this.#servers, this.#auth));
  }

  get memberApi(): MemberApi {
    return (this.#memberApi ??= new MemberApi(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get publishingdestination(): Publishingdestination {
    return (this.#publishingdestination ??= new Publishingdestination(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get threatentityset(): Threatentityset {
    return (this.#threatentityset ??= new Threatentityset(this.#rawClient, this.#servers, this.#auth));
  }

  get threatintelset(): Threatintelset {
    return (this.#threatintelset ??= new Threatintelset(this.#rawClient, this.#servers, this.#auth));
  }

  get trustedentityset(): Trustedentityset {
    return (this.#trustedentityset ??= new Trustedentityset(this.#rawClient, this.#servers, this.#auth));
  }
}
