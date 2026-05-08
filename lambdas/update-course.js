const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  try {
    const requestBody = event.body ? JSON.parse(event.body) : event;

    const courseId = event.pathParameters ? event.pathParameters.id : requestBody.id;

    if (!courseId) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing course ID in URL" })
        };
    }

    const params = {
      Item: {
        id: { S: courseId },
        title: { S: requestBody.title },
        watchHref: { S: requestBody.watchHref },
        authorId: { S: requestBody.authorId },
        length: { S: requestBody.length },
        category: { S: requestBody.category }
      },
      TableName: process.env.TABLE_NAME
    };
    

    await dynamodb.putItem(params);
    
    const updatedCourse = {
      id: params.Item.id.S,
      title: params.Item.title.S,
      watchHref: params.Item.watchHref.S,
      authorId: params.Item.authorId.S,
      length: params.Item.length.S,
      category: params.Item.category.S
    };

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Credentials": true,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(updatedCourse) 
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