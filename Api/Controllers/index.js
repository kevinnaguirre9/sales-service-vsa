const container = require('../../Providers/Provider');

const PostStudent = container.resolve('PostStudent');

const GetStudent = container.resolve('GetStudent');

module.exports = {
    PostStudent,
    GetStudent,
};