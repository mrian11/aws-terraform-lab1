provider "aws" {
  region = "eu-central-1"
}


module "dynamodb_courses" {
  source     = "./modules/dynamodb"
  context    = module.this.context
  table_name = "courses"
  hash_key   = "id"
}

module "dynamodb_authors" {
  source     = "./modules/dynamodb"
  context    = module.this.context
  table_name = "authors"
  hash_key   = "id"
}


module "lambda_get_all_authors" {
  source          = "./modules/lambda"
  context         = module.this.context
  function_name   = "get-all-authors"
  source_file     = "${path.root}/lambdas/get-all-authors.js"
  table_name      = "${module.this.id}-authors"
  table_arn       = module.dynamodb_authors.table_arn
  dynamodb_action = "dynamodb:Scan"
}

module "lambda_get_all_courses" {
  source          = "./modules/lambda"
  context         = module.this.context
  function_name   = "get-all-courses"
  source_file     = "${path.root}/lambdas/get-all-courses.js"
  table_name      = "${module.this.id}-courses"
  table_arn       = module.dynamodb_courses.table_arn
  dynamodb_action = "dynamodb:Scan"
}

module "lambda_get_course" {
  source          = "./modules/lambda"
  context         = module.this.context
  function_name   = "get-course"
  source_file     = "${path.root}/lambdas/get-course.js"
  table_name      = "${module.this.id}-courses"
  table_arn       = module.dynamodb_courses.table_arn
  dynamodb_action = "dynamodb:GetItem"
}

module "lambda_save_course" {
  source          = "./modules/lambda"
  context         = module.this.context
  function_name   = "save-course"
  source_file     = "${path.root}/lambdas/save-course.js"
  table_name      = "${module.this.id}-courses"
  table_arn       = module.dynamodb_courses.table_arn
  dynamodb_action = "dynamodb:PutItem"
}

module "lambda_update_course" {
  source          = "./modules/lambda"
  context         = module.this.context
  function_name   = "update-course"
  source_file     = "${path.root}/lambdas/update-course.js"
  table_name      = "${module.this.id}-courses"
  table_arn       = module.dynamodb_courses.table_arn
  dynamodb_action = "dynamodb:PutItem"
}

module "lambda_delete_course" {
  source          = "./modules/lambda"
  context         = module.this.context
  function_name   = "delete-course"
  source_file     = "${path.root}/lambdas/delete-course.js"
  table_name      = "${module.this.id}-courses"
  table_arn       = module.dynamodb_courses.table_arn
  dynamodb_action = "dynamodb:DeleteItem"
}