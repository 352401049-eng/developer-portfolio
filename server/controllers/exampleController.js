const exampleController = {
  getExample: (req, res) => {
    res.json({ message: '这是一个示例控制器' });
  }
};

module.exports = exampleController;
