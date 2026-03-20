variable "context" {
  description = "Контекст для неймінгу"
  type        = any
}

variable "function_name" {
  description = "Назва функції"
  type        = string
}

variable "source_file" {
  description = "Шлях до файлу з кодом (JS)"
  type        = string
}

variable "table_name" {
  description = "Назва таблиці DynamoDB, до якої потрібен доступ"
  type        = string
}

variable "table_arn" {
  description = "ARN таблиці DynamoDB для надання прав доступу"
  type        = string
}

variable "dynamodb_action" {
  description = "Дозвіл для DynamoDB (наприклад, dynamodb:Scan або dynamodb:PutItem)"
  type        = string
}