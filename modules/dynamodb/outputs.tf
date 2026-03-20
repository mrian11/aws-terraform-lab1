output "table_arn" {
  description = "ARN таблиці DynamoDB"
  value       = aws_dynamodb_table.this.arn
}