class PostStudent {

    constructor(
        { CreateStudentService }
    ) {
        this.createStudentService = CreateStudentService
    }

    async exec(req, res){

        const response = await this.createStudentService.exec(req);

        if(!response) {
            return res.status(204).json({message:"No content found"});
        }

        return res.status(200).send(response);
    }

}

module.exports = PostStudent;