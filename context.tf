module "this" {
  source  = "cloudposse/label/null"
  version = "0.25.0"
  
  namespace  = "st"       
  environment = "dev"     
  stage      = "lab1"    
}