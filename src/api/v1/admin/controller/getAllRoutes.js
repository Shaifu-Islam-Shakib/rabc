const getAllRoutes = async (req, res) => {
  const stack = req.app._router.stack
  const routes = [];
  stack.forEach(data => {
    

    if (data.name === 'router' && data.handle.stack) {
      
      data.handle.stack.forEach(handler => {
      


        routes.push({
         path: handler.route.path,
         methods: handler.route.methods
        });
      });
    }

  });
  
  res.status(200).json({
    message:'fetch all routes',
    data:routes
  });
};
export { getAllRoutes };