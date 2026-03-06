require("dotenv").config();
const {s3} = require("../utils/aws-helper")

// hàm randomString để tạo ra chuỗi ngẫu nhiên với độ dài numberCharacter ký tự dùng để tạo tên file
const randomString = (numberCharacter) => {
    return `${Math.random()
        .toString(36)
        .substring(2, numberCharacter + 2)
    }`
}

// mảng FILE_TYPE_MATCH chứa các loại file được phép upload lên S3
const FILE_TYPE_MATCH = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/gif",
  "video/mp3",
  "video/mp4",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "application/vnd.rar",
  "application/zip",
];

// hàm uploadFile sẽ thược hiện upload fil lên AWS S3
const uploadFile = async file => {
  /**
   * Bước 1: Tạo tên file mới với định dạng: randomString(4)-timestamp-originalname
   * Bước 2: Kiểm tra loại file có phù hợp với FILE_TYPE_MATCH hay không
   * Bước 3: Tạo một object uploadParams chứa thông tin của file cần upload
   * Bước 4: Thực hiện upload file lên AWS S3 bằng method upload
   * Bước 5: Trả về thông tin của file đã upload
   * Bước 6: Xử lý lỗi nếu có
   */
    const filePath = `${randomString(4)}-${new Date().getTime()}-${file?.originalname}`; // tạo tên file mới

    if (FILE_TYPE_MATCH.indexOf(file.mimetype) === -1) {
      // Kiểm tra loại file có phù hợp với FILE_TYPE_MATCH hay không, nếu file.metaType không nằm trong FILE_TYPE_MATCH thì throw error
      throw new Error(`${file?.originalname} is invalid!`)
    }

    const uploadParams = {
        // tạo object uploadParams chứa thông tin của file cần upload
        Bucket: process.env.BUCKET_NAME, // tên bucket trong AWS S3
        Body: file?.buffer, // dữ liệu của file dưới dạng buffer
        Key: filePath, // tên file mới
        ContentType: file?.mimetype, // loại file
    }

    try {
        const data = await s3.upload(uploadParams).promise(); // thực hiện upload file lên AWS S3 bằng method upload
        
        console.log(`File uploaded successfully. ${data.Location}`);

        const fileName = `${process.env.CLOUDFRONT_URL}${data.Key}`; // Trả về thông tin của file đã upload link file từ CloudFront URL

        return fileName;
    } catch (error) {
        console.error("Error uploading file to AWS S3: ", error);
        throw new Error("Error uploading file to AWS S3");
    }
}

module.exports = { uploadFile }