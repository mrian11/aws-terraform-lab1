const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  const params = {
    Key: { id: { S: event.id } },
    TableName: process.env.TABLE_NAME
  };
  const data = await dynamodb.deleteItem(params);
  return data;
};