import { fmt } from "../formatters/entities.js";
import * as a from "../schemas/auth.js";
import * as c from "../schemas/companies.js";
import * as j from "../schemas/job-posts.js";
import * as r from "../schemas/roles.js";
import * as s from "../schemas/application-stages.js";
import * as ap from "../schemas/applications.js";
import type { Endpoint } from "./types.js";

/** The full Application Tracker API list. Add one entry here to add a tool. */
export const endpoints: Endpoint[] = [
  // Auth
  { name: "login", description: "Log in; stores the session for later calls", method: "POST", path: "/api/auth/login", schema: a.loginInput, auth: false, session: "store", format: fmt.user },
  { name: "logout", description: "Log out", method: "POST", path: "/api/auth/logout", schema: a.emptyInput, auth: true, session: "clear", format: fmt.loggedOut },
  // Companies
  { name: "search_companies", description: "Search companies by name", method: "GET", path: "/api/companies", schema: c.searchCompaniesInput, auth: true, format: fmt.list("companies") },
  { name: "create_company", description: "Create a company", method: "POST", path: "/api/companies", schema: c.createCompanyInput, auth: true, format: fmt.created("Company") },
  // Job posts
  { name: "search_job_posts", description: "Search job posts by text and/or company", method: "GET", path: "/api/job-posts", schema: j.searchJobPostsInput, auth: true, format: fmt.list("job posts") },
  { name: "create_job_post", description: "Create a job post", method: "POST", path: "/api/job-posts", schema: j.createJobPostInput, auth: true, format: fmt.created("Job post") },
  { name: "get_job_post", description: "Get a job post by id", method: "GET", path: "/api/job-posts/:id", schema: j.jobPostIdInput, auth: true, format: fmt.one },
  { name: "update_job_post", description: "Update fields of a job post", method: "PATCH", path: "/api/job-posts/:id", schema: j.updateJobPostInput, auth: true, format: fmt.one },
  { name: "delete_job_post", description: "Delete a job post", method: "DELETE", path: "/api/job-posts/:id", schema: j.jobPostIdInput, auth: true, format: fmt.deleted },
  // Roles
  { name: "search_roles", description: "Search roles", method: "GET", path: "/api/roles", schema: r.searchRolesInput, auth: true, format: fmt.list("roles") },
  { name: "create_role", description: "Create a role", method: "POST", path: "/api/roles", schema: r.createRoleInput, auth: true, format: fmt.created("Role") },
  // Application stages
  { name: "search_application_stages", description: "Search application stages", method: "GET", path: "/api/application-stages", schema: s.searchApplicationStagesInput, auth: true, format: fmt.list("application stages") },
  { name: "create_application_stage", description: "Create an application stage", method: "POST", path: "/api/application-stages", schema: s.createApplicationStageInput, auth: true, format: fmt.created("Application stage") },
  // Applications
  { name: "search_applications", description: "Search applications by job post and/or stage", method: "GET", path: "/api/applications", schema: ap.searchApplicationsInput, auth: true, format: fmt.list("applications") },
  { name: "create_application", description: "Create an application for a job post", method: "POST", path: "/api/applications", schema: ap.createApplicationInput, auth: true, format: fmt.created("Application") },
];
