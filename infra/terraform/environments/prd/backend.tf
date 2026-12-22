terraform {
  backend "gcs" {
    bucket = "gcs-tfstate-0878"
    prefix = "prj-giovani-portfolio-prd-7067"
  }
}
