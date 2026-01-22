import {Post} from '../../models/postModel.js';
const createPost = async ({title,description,categoryId,userId}) =>{
  const isExist = await Post.findOne({
    title:{
      $regex:title,
      $options:'i'
    }
  });
  if(isExist) throw new Error(`Post already have with the titile: ${title}`);
  const post = new Post({
    title,
    description,
    user:userId,
    category:categoryId
  });
  await post.save();
  return post;
};
export {createPost};