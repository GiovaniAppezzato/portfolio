locals {
  portfolio_bucket_name = "gcs-giovani-portfolio-7067"
}

resource "google_storage_bucket" "portfolio" {
  name                        = local.portfolio_bucket_name
  location                    = var.region
  storage_class               = "STANDARD"
  uniform_bucket_level_access = true
  public_access_prevention    = "inherited"

  depends_on = [google_project_service.core]
}

resource "google_storage_bucket_iam_member" "portfolio_public_read" {
  bucket = google_storage_bucket.portfolio.name
  role   = "roles/storage.legacyObjectReader"
  member = "allUsers"
}

resource "google_service_account" "portfolio_deploy" {
  account_id   = "sa-deploy-portfolio"
  display_name = "Portfolio deploy"
  description  = "Identity the deploy workflow assumes to publish the portfolio build."

  depends_on = [google_project_service.core]
}

resource "google_service_account_iam_member" "portfolio_deploy_workload_identity" {
  service_account_id = google_service_account.portfolio_deploy.name
  role               = "roles/iam.workloadIdentityUser"
  member             = "principalSet://iam.googleapis.com/${var.workload_identity_pool}/attribute.repository/${var.github_repository}"
}

resource "google_storage_bucket_iam_member" "portfolio_deploy_writer" {
  bucket = google_storage_bucket.portfolio.name
  role   = "roles/storage.objectAdmin"
  member = "serviceAccount:${google_service_account.portfolio_deploy.email}"
}

resource "google_storage_bucket_iam_member" "portfolio_deploy_bucket_reader" {
  bucket = google_storage_bucket.portfolio.name
  role   = "roles/storage.legacyBucketReader"
  member = "serviceAccount:${google_service_account.portfolio_deploy.email}"
}
