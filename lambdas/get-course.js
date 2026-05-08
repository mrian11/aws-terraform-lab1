const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  try {
    const courseId = event.pathParameters ? event.pathParameters.id : event.id;

    if (!courseId) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing course ID in URL" })
        };
    }

    const params = {
      Key: { id: { S: courseId } },
      TableName: process.env.TABLE_NAME
    };

    const data = await dynamodb.getItem(params);

    if (!data.Item) {
        return {
            statusCode: 404,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Course not found" })
        };
    }

    const course = {
      id: data.Item.id.S, 
      title: data.Item.title.S, 
      watchHref: data.Item.watchHref.S,
      authorId: data.Item.authorId.S, 
      length: data.Item.length.S, 
      category: data.Item.category.S
    };

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Credentials": true,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(course)
    };

  } catch (error) {
    console.error("GET COURSE ERROR:", error);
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