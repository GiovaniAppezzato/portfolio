variable "project_id" {
  description = "ID of the GCP project managed by this environment."
  type        = string
}

variable "region" {
  description = "Default region for the resources."
  type        = string
}

variable "github_repository" {
  description = "GitHub repository, as owner/name, allowed to deploy the portfolio."
  type        = string
}

variable "workload_identity_pool" {
  description = "Full resource name of the Workload Identity pool that trusts GitHub Actions."
  type        = string
}
