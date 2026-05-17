const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  try {
    const params = { TableName: process.env.TABLE_NAME };
    const data = await dynamodb.scan(params);
    throw new Error("Проблема брат, не тупи, не працює")
    const authors = data.Items.map(item => ({
      id: item.id.S, 
      firstName: item.firstName.S, 
      lastName: item.lastName.S
    }));

  
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*", 
        "Access-Control-Allow-Credentials": true,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(authors) 
    };

  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: "Internal server error", error: error.message })
    };
  }
};