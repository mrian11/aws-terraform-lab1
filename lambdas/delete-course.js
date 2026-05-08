const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  try {
    const courseId = event.pathParameters ? event.pathParameters.id : event.id;

    if (!courseId) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing course ID" })
        };
    }

    const params = {
      Key: { id: { S: courseId } },
      TableName: process.env.TABLE_NAME
    };
    

    const data = await dynamodb.deleteItem(params);
    
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*", 
        "Access-Control-Allow-Credentials": true,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: "Course deleted successfully", data: data })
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