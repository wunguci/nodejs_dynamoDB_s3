require("dotenv").config(); 
const AWS = require("aws-sdk");
// load environment giá trị từ file .env để config cho AWS SDK

AWS.config.update({
  region: process.env.REGION, // Region  của DynamoDB
  accessKeyId: process.env.ACCESS_KEY_ID, // Access key ID của IAM user có quyền truy cập vào DynamoDB
  secretAccessKey: process.env.SECRET_ACCESS_KEY, // Secret access key của IAM user có quyền truy cập vào DynamoDB
});

const s3 = new AWS.S3(); // khởi tạo S3 service object

const dynamoDB = new AWS.DynamoDB.DocumentClient(); // khởi tạo DynamoDB service object

module.exports = { s3, dynamoDB };