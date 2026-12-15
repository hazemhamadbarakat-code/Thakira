/**
 * DATA LAYER — Thakira User Database
 * ----------------------------------------------------------------
 * Source of truth for authorized identities and their RBAC roles.
 *
 * Accounts and passwords live in Supabase Auth (hashed), never in
 * source code. This file only defines roles and their permissions.
 */

export type Role = "member" | "admin";

/**
 * Permission catalogue — derived from the Phase 1/2 functional model
 * and the backend operations diagram.
 */
export const PERMISSIONS = {
  member: [
    "discover:read",
    "archive:read",
    "heritage:read",
    "journey:read",
    "contribute:write",
    "submissions:read",
    "vr:view",
    "profile:read",
    "quiz:participate",
    "daleel:use",
  ],
  admin: [
    "admin:overview",
    "admin:users:manage",
    "admin:logs:read",
    "admin:maintenance:execute",
    "admin:ip:block",
    "admin:backup:initiate",
    "admin:integrity:verify",
    "admin:restore:execute",
  ],
} as const;

export const ROLE_LANDING: Record<Role, string> = {
  member: "/discover",
  admin: "/admin",
};
