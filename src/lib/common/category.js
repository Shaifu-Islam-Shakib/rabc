import { Category } from '../../models/categoryModel.js';
const addCategory = async (categoryName) => {

  const isExist = await Category.findOne({
    name: {
      $regex: categoryName,
      $options: 'i'
    }
  });
  if (isExist) throw new Error('category name already exist');
  const category = new Category({
    name: categoryName
  });
  await category.save();
  return category;
};
const getCategory = async () => {
  const category = await Category.find({});
  return category.map(c => c._doc);
};
const updateCategory = async (id, categoryName) => {
  const category = await Category.findOne({ _id: id });
  if (!category) throw new Error('category is not found');
  const isExist = await Category.findOne({
    _id:{$ne:id},
    name: {
      $regex: categoryName,
      $options: 'i'
    }
  });
  if (isExist) throw new Error(`category with name ${categoryName} already exists`);
  category.name = categoryName ?? category.name;
  await category.save();
  return category;

};
const deleteCategory = async(id) =>{
  const isExist = await Category.findOne({_id:id});
  if(!isExist) throw new Error(`category with id ${id} is not exist`);
  const category = await Category.findByIdAndDelete({_id:id});
  return category;
};
export {
  addCategory,
  getCategory,
  updateCategory,
  deleteCategory
};