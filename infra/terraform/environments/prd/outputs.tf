output "portfolio_bucket" {
  description = "Bucket that hosts the portfolio build."
  value       = google_storage_bucket.portfolio.name
}

output "portfolio_deploy_service_account" {
  description = "Service account the deploy workflow assumes to publish the build."
  value       = google_service_account.portfolio_deploy.email
}
