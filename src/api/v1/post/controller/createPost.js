import * as postService from '../../../../lib/post/index.js';
const createPost = async (req, res, next) => {
  
  const {title,description} = req.body;
  const userId = req.user._id;
  const categoryId = req.params.categoryId;
  const post = await postService.createPost({title,description,userId,categoryId});
  res.status(201).json({
    message:'post created successfully',
    data:post
  });
};
export { createPost };