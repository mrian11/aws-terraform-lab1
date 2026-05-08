const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

const replaceAll = (str, find, replace) => str.replace(new RegExp(find, "g"), replace);

exports.handler = async (event) => {
  try {
    const requestBody = event.body ? JSON.parse(event.body) : event;

    if (!requestBody || !requestBody.title) {
        return {
            statusCode: 400,
            headers: { "Access-Control-Allow-Origin": "*" },
            body: JSON.stringify({ message: "Missing course title" })
        };
    }

    const id = replaceAll(requestBody.title, " ", "-").toLowerCase();
    
    const params = {
      Item: {
        id: { S: id }, 
        title: { S: requestBody.title },
        watchHref: { S: `http://www.pluralsight.com/courses/${id}` },
        authorId: { S: requestBody.authorId }, 
        length: { S: requestBody.length },
        category: { S: requestBody.category }
      },
      TableName: process.env.TABLE_NAME
    };

    await dynamodb.putItem(params);
    
    const savedCourse = {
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
      body: JSON.stringify(savedCourse)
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