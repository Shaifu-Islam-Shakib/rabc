import * as categoryService from '../../../../lib/common/index.js';
const addCategory = async (req, res, next) => {
  const { categoryName } = req.body;
  const category = await categoryService.addCategory(categoryName);
  res.status(200).json({
    message: 'category creayed successfully',
    data: category
  });
};
const getCategory = async (req, res, next) => {
  try {
    const category = await categoryService.getCategory();
    res.status(200).json({
      message: 'Fetch all category',
      data: category
    });
  } catch (e) {
    next(e);
  }
};
const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!id) throw new Error('Id is not provided');
    const { categoryName } = req.body;
    const category = await categoryService.updateCategory(id, categoryName);
    res.status(200).json({
      message: 'category updated successfully',
      data: category
    });
  } catch (e) {
    next(e);
  }
};
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const category = await categoryService.deleteCategory(id);
    
    res.status(200).json({
      message: 'category delete successfully'
    });
  } catch (e) {
    next(e);
  }
};
export {
  addCategory,
  getCategory,
  updateCategory,
  deleteCategory

};