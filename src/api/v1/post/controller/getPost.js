import * as postService from '../../../../lib/post/index.js';
const getPost = async (req,res,next) =>{
  const post = await postService.getPost();
  console.log(post)
  res.send('success');
};
export {getPost};