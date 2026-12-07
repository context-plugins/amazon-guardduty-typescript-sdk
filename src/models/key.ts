import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specific indicator keys observed in the attack sequence. For description of the valid values for
 * key, see Attack sequence finding details in the Amazon GuardDuty User Guide.
 */
export const Key = {
  SuspiciousUserAgent: "SUSPICIOUS_USER_AGENT",
  SuspiciousNetwork: "SUSPICIOUS_NETWORK",
  MaliciousIp: "MALICIOUS_IP",
  TorIp: "TOR_IP",
  AttackTactic: "ATTACK_TACTIC",
  HighRiskApi: "HIGH_RISK_API",
  AttackTechnique: "ATTACK_TECHNIQUE",
  UnusualApiForAccount: "UNUSUAL_API_FOR_ACCOUNT",
  UnusualAsnForAccount: "UNUSUAL_ASN_FOR_ACCOUNT",
  UnusualAsnForUser: "UNUSUAL_ASN_FOR_USER",
  SuspiciousProcess: "SUSPICIOUS_PROCESS",
  MaliciousDomain: "MALICIOUS_DOMAIN",
  MaliciousProcess: "MALICIOUS_PROCESS",
  CryptominingIp: "CRYPTOMINING_IP",
  CryptominingDomain: "CRYPTOMINING_DOMAIN",
  CryptominingProcess: "CRYPTOMINING_PROCESS",
  MaliciousFile: "MALICIOUS_FILE",
  Vulnerability: "VULNERABILITY",
  MaliciousPackage: "MALICIOUS_PACKAGE",
  Misconfiguration: "MISCONFIGURATION",
  Reachability: "REACHABILITY",
  SensitiveData: "SENSITIVE_DATA",
} as const;
export type Key = (typeof Key)[keyof typeof Key] | (string & {});

export const keySchema: EnumSchema<Key> = s.enumOf<Key>(Key);
