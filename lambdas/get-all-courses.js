const { DynamoDB } = require("@aws-sdk/client-dynamodb");
const dynamodb = new DynamoDB();

exports.handler = async (event) => {
  try {
    const params = { TableName: process.env.TABLE_NAME };
    const data = await dynamodb.scan(params);
    
    const courses = data.Items.map(item => ({
      id: item.id.S, 
      title: item.title.S, 
      watchHref: item.watchHref.S,
      authorId: item.authorId.S, 
      length: item.length.S, 
      category: item.category.S
    }));


    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*", 
        "Access-Control-Allow-Credentials": true,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(courses) 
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