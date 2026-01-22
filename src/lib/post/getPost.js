import {Post} from '../../models/postModel.js';
const getPost = async () =>{
  const post = await Post.find({}).populate('category');
  return post;
};
export { getPost };