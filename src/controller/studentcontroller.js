const Student = require("../../src/models/stoudentmodel");

class StudentController {
  // getStudent(req,res) {
  //     res.render('home',{
  //         title:'home page',
  //         name:"my name is Raju"
  //     })

  // }
  // getAbout(req,res){
  //     res.render('about',{
  //         title:"about page",
  //         product:[
  //             {
  //                 id:1,
  //                 pname:'Micromax',
  //                 price:50000
  //             },
  //             {
  //                 id:2,
  //                 pname:'Lakme',
  //                 price:400
  //             }
  //         ]
  //     })
  // }
  // getProduct(req,res){
  //     res.render('product',{
  //         title:"product page",
  //         product:[
  //             {
  //                 id:1,
  //                 pname:'Micromax',
  //                 price:50000
  //             },
  //             {
  //                 id:2,
  //                 pname:'Lakme',
  //                 price:400
  //             }
  //         ]
  //     })

  // }
  async createStudent(req, res) {
    try {
      const { name, city } = req.body;
      console.log(req.body);
      if (!name || !city) {
        return res.status(404).json({
          status: false,
          message: "All files are required",
        });
      }
      const studentdata = new Student({
        name,
        city,
      });
      const data = await studentdata.save();
      if (data) {
        return res.status(201).json({
          status: true,
          message: "Student data successfully",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async getStudent(req, res) {
    try {
      const getData = await Student.find();
      if (getData) {
        return res.status(200).json({
          status: true,
          message: "Student get successfully",
          total: getData.length,
          data: getData,
        });
      }
    } catch (error) {
      return res.status(500).json({
        status: true,
        message: error.message,
      });
    }
  }
  async getSingleData(req, res) {
    try {
      const id = req.params.id;
      const getSingleData = await Student.findById(id);
      if (!getSingleData) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "get single data",
        data: getSingleData,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateStudent(req, res) {
    try {
      const id = req.params.id;
      const { name, city } = req.body;
      const updatestudent = await Student.findByIdAndUpdate(
        id,
        { name, city },
        { new: true },
      );
      if (!updatestudent) {
        return res.status(404).json({
          success: false,
          message: "Data not found",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Data updated successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async deleteStudent(req,res) {
    try {
        const id=req.params.id
        await Student.findByIdAndDelete(id)
        return res.status(200).json({
            success:true,
            message:"Data deleted successfully"
        })
        
    } catch (error) {
        return res.status(200).json({
            success:false,
            message:error.message
        })
    }
  }
  async softDeleteByID(req,res) {
    try {
        const id=req.params.id
        const updatedinfo=await Student.findByIdAndUpdate({
            _id:id},
            {
               $set: {isDeleted:true}
            }
        )
        return res.status(200).json({
            message:"soft deleted",
            status:true
        })
    } catch (error) {
        return res.status(500).json({
            status:true,
            message:error.message
        })
    }
  }
  async searchbyname(req,res){
    try {
      const name=req.params.name
      const getData=await Student.find({name:name})
      return res.status(200).json({
        message:"Student fetched",
        data:getData
      })
    } catch (error) {
      return res.status(404).json({
        message:error.message,
        status:false
      })
    }
  }
}
module.exports = new StudentController();
