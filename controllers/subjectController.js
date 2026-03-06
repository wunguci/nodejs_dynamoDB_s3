const SubjectModel = require("../models/subject");
const Controller = {};
const {validatePayload, validateUpdate} = require("../utils/validate");
const { uploadFile } = require("../services/file.service");

// method get thực hiện lấy tất cả các subject từ table Subject
Controller.get = async (req, res) => {
  /**
   * B1: thực hiện lất all các subject từ table Subject bằng method getSubjects cua SubjectModel mà ta đã tạo
   * B2: trả về thông tin của các subject đã lấy
   */
  try {
    const subjects = await SubjectModel.getSubjects();
    return res.render("index", {subjects});
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting subjects");
  }
};

// method getOne thực hiện lấy thông tin của subject dauwj vào id
Controller.getOne = async (req, res) => {
  /**
   * B1: lấy id của subject từ param của request
   * B2: thực hiện lấy thông tin của subject dựa vào
   * B3: nếu subject tồn tại thì trả về thông tin của subject
   * B4: xử lý lỗi nếu có
   */
  try {
    const { id } = req.params;
    const subject = await SubjectModel.getOneSubject(id);
    if (subject) {
      return res.render("edit", { subject });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Error getting subject");
  }
};

// method post thực hiện tạp mới một subject
Controller.post = async (req, res) => {
    /**
     * B1: validate dữ liệu trước khi tạo mới 1 subject
     * B2: nếu dữ liệu không hợp lệ thì trả về lỗi
     * B3: nếu dữ liệu hợp lệ thì thực hiện tạo mới subject bằng method createSubject của SubjectModel mà ta đã tạo
     * B4: trả về thông báo tạo mới subject thành công
     * B5: xử lý lỗi nếu có
     */
    const errors = validatePayload(req.body);
    if (errors) {
        res.send(errors.join(", "));
    }
    const {name, type, semester, faculty} = req.body; // lấy thông tin của subject từ request.body 
    const image = req.file; // lấy file ảnh từ request.file
    try {
        const imageUrl = await uploadFile(image); // upload file ảnh lên s3 và lấy url của ảnh
        const subject = await SubjectModel.createSubject({
            name,
            type,
            semester,
            faculty,
            image: imageUrl
        });

        console.log("Subject created", subject);
        res.redirect("/subjects"); // sau khi tạo mới subject thành công thì redirect về trang danh sách subject
    } catch (error) {
        res.status(500).send("Error creating subject");
    }
}

// method put sẽ thực hiện cập nhật thông tin của subject dựa vào id
Controller.put = async (req, res) => {
  /**
   * B1: Validate dữ liệu trước khi cập nhật subject
   * B2: Nếu dữ liệu không hợp lệ thì trả về lỗi
   * B3: Nếu dữ liệu hợp lệ thì thực hiện cập nhật thông tin của subject bằng method updateSubject của SubjectModel mà ta đã tạo
   * B4: Trả về thông báo cập nhật subject thành công
   * B5: Xử lý lỗi nếu có
   * B6: Chú ý: ở đây ta cần thực hiện upload file ảnh mới lên S3 nếu người dùng thay đổi file ảnh
   */
  try {
    const {id} = req.params;
    const errors = validateUpdate(req.body);
    const image = req.file;
    if (errors) {
        res.send(errors.join(", "));
    }
    const {name, type, semester, faculty} = req.body;
    const imageUrl = await uploadFile(image);
    const subject = await SubjectModel.updateSubject(id, {
        name,
        type,
        semester,
        faculty,
        image: imageUrl
    })
    if (subject) {
        console.log("Subject updated", subject);
        res.redirect("/subjects"); // sau khi cập nhật subject thành công thì redirect về trang danh sách subject
    }
  } catch (error) {
    console.error("Error updating subject: ", error);
    res.status(500).send("Error updating subject");
  }
}

// method delete sẽ thực hiện xóa subject dựa vào id
Controller.delete = async (req, res) => {
    /**
     * B1: lấy id của subject từ param của request
     * B2: thực hiện lấy thông tin của subject dựa vào id bằng method getOneSubject của SubjectModel mà ta đã tạo
     */
    try {
        const {id} = req.params;
        const existSubject = await SubjectModel.getOneSubject(id);
        const subject = await SubjectModel.deleteSubject(id, existSubject.name);
        if (subject) {
            console.log("Subject deleted", subject);
            res.redirect("/subjects"); // sau khi xóa subject thành công thì redirect về trang danh sách subject
        }
    } catch (error) {
        console.error("Error deleting subject: ", error);
        res.status(500).send("Error deleting subject");
    }
}

module.exports = Controller;
