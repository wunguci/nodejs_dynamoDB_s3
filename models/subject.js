const {dynamoDB} = require('../utils/aws-helper')
const { v4: uuidv4 } = require('uuid'); // thư viện để tạo uuid cho subject

const tableName = "Subjects";

// tạo 1 object SubjectModel chứa các method đọc, thêm, xóa, sửa để thao tác với DynamoDB
const SubjectModel = {
    createSubject: async subjectData => {
        /**
         * B1: create 1 unique ID cho subject
         * B2: tạo 1 object params chứa thông tin của subject
         * B3: thực hiện thêm subject vào model
         * B4: trả về thông tin của subject đã tạo 
         * B5: xử lý lỗi nếu có
         */
        const subjectId = uuidv4(); // B1
        const params = {
          // B2
          TableName: tableName, // tên bảng trong DynamoDB
          Item: {
            id: subjectId,
            name: subjectData.name,
            type: subjectData.type,
            semester: subjectData.semester,
            faculty: subjectData.faculty,
            image: subjectData.image,
          },
        };
        try {
          await dynamoDB.put(params).promise(); //  thêm subject vào table bằng method put
          return { id: subjectId, ...subjectData };
        } catch (error) {
            console.error("Error creating subject: ", error);
            throw error;
        }
    },

    // method getSubjects thực hiện lấy tất cả các subject từ table Subjects
    getSubjects: async () => {
        /**
         * B1: tạo 1 object params chứa thông tin của table Subjects
         * B2: thực hiện lấy tất cả các subject từ table Subject bằng method scan
         * B3: tả về thông của subjects đã lấy
         */
        const params = {
            TableName: tableName,
        }

        try {
            const subjects = await dynamoDB.scan(params).promise();
            return subjects.Items;
        } catch (error) {
            console.log('Error getting subjects: ', error);
            throw error;
        }
    },
    
    // method updateSubject cập nhật thông tin của subject 
    updateSubject: async (subjectId, subjectData) => {
        /**
         * B1: tạo 1 object params chứa thông tin của subject cần cập nhật
         * B2: thực hiện cập nhật thông tin của subject bằng method update
         * B3: trả về thông tin của subject đã cập nhật 
         * B4: xử lý lỗi nếu có
         */

        const params = {
            TableName: tableName,
            Key: {
                // key của subject cần cập nhật
                id: subjectId, // id là partition key
                name: subjectData.name, // bởi vì ta có thêm sort key nên cần thêm name vào  
            },
            UpdateExpression: "set #t = :type, #s = :semester, #f = :faculty, #i = :image", // cập nhật các trường type, semester, faculty, image
            ExpressionAttributeNames: {
                // Alias cho các trường cần cập nhật
                "#t": "type",
                "#s": "semester",
                "#f": "faculty",
                "#i": "image",
            },
            // giá trị mới của các trường cần cập nhật
            ExpressionAttributeValues: {
                ":type": subjectData.type,
                ":semester": subjectData.semester,
                ":faculty": subjectData.faculty,
                ":image": subjectData.image,
            },
            ReturnValues: "ALL_NEW", // trả về thông tin của subject sau khi đã cập nhật
            // có các option khác như: NONE, UPDATE_OLD, ALL_OLD, ALL_NEW
        };

        try {
            const updatedSubject = await dynamoDB.update(params).promise();
            return updatedSubject.Attributes; // trả về thông tin của subject sau khi đã cập nhật 
        } catch (error) {
            console.log('Error updating subjectL: ', error);
            throw error;
        }
    },

    // method deleteSubject thực hiện xóa subject khỏi table Subjects
    deleteSubject: async (subjectId, subjectName) => {
        /**
         * B1: tạo 1 object params chứa thông tin của subject cần xóa
         * B2: thực hiện xóa subject bằng method delete
         * B3: trả về thông tin của subject đã xóa
         * B4: xử lý lỗi nếu có
         */
        const params = {
            TableName: tableName,
            Key: {
                id: subjectId, // id là partition key
                name: subjectName, // bởi vì ta có thêm sort key nên cần thêm name vào
            },
        }
        
        try {
            await dynamoDB.delete(params).promise();
            return {id: subjectId }; // trả về id của subject đã xóa
        } catch (error) {
            console.log('Error deleting subject: ', error)
            throw error;
        }
    },

    // method getOneSubject thực hiện lấy thông tin của 1 subject dựa vào subjectId
    getOneSubject: async subjectId => {
        /**
         * B1: tạo 1 object params chứa thông tin của subject cần lấy
         * B2: thực hiện lấy thông tin của subject bằng method query
         * B3: trả về thông tin của subject đã lấy
         * B4: xử lý lỗi nếu có
         */
        const params = {
            TableName: tableName,
            KeyConditionExpression: "id = :id", // điều kiện để lấy subject dựa trên subject Id
            // giá trị của điều kiện trên
            ExpressionAttributeValues: {
                ":id": subjectId,
            }
        }

        try {
            const data = await dynamoDB.query(params).promise(); // thực hiện lấy thông tin của subject bằng method query
            return data.Items[0]; // trả về thông tin của subject đã lấy (chỉ có 1 subject)
        } catch (error) {
            console.log('Error getting one subject: ', error);
            throw error;
        }
    }
}

module.exports = SubjectModel;