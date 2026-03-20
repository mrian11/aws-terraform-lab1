const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  const params = { TableName: process.env.TABLE_NAME };
  const data = await dynamodb.scan(params);
  return data.Items.map(item => ({
    id: item.id.S, 
    firstName: item.firstName.S, 
    lastName: item.lastName.S
  }));
};