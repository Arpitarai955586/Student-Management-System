const Student =require('../models/student')
// Create
exports.createStudent = async (req, res) => {
    console.log("API hit hua");
    console.log("Body:", req.body);
    try {
        const student = new Student(req.body);
         console.log("Saving to DB...");
        const saved = await student.save();

        res.status(201).json({
            message: "Student created",
            data: saved
        });
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
//  Read
exports.getStudent=async(req,res)=>{
    try{
        const student=await Student.find()
        res.status(200).json({message:"student fetching Successfully",data:student})
        
    } catch(error){
        res.status(500).json({error:error.message})
    }
}
// update
exports.updateStudent=async(req,res)=>{
    try{
        const updated=await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )
        if(!updated){
            return res.status(404).json({message:"student not found"})
        }
        res.status(200).json({message:"updated is successfully",body:updated})
    }
    catch(error){
        res.status(404).json({error:error.message})
    }
}
// delete
exports.deletestudent=async(req,res)=>{
    try{
        const deleted=await Student.findByIdAndDelete(req.params.id)
        if(!deleted){
            res.status(404).json({message:"student not found"})
        }
        res.status(200).json({message:"deleted successfully",data:deleted})
    }
    catch (error){
         res.status(404).json({error:error.message})
    }
}