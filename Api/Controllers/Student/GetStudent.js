class GetStudent {

    constructor(
        { FindStudent }
    ) {
        this.findStudent = FindStudent
    }

    async exec(req, res){

        const response = await this.findStudent.exec(req);

        if(!response) {
            return res.sendStatus(204).json({message:"No content found"});
        }

        return res.status(200).send(response);
    }

}

module.exports = GetStudent;