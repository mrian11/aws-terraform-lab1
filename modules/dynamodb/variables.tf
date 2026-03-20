variable "context" {
  description = "Контекст від модуля terraform-null-label"
  type        = any
}

variable "table_name" {
  description = "Назва таблиці DynamoDB"
  type        = string
}

variable "hash_key" {
  description = "Головний ключ таблиці"
  type        = string
  default     = "id"
}