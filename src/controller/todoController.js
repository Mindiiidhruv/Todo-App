const TodoList = require("../models/Todo");

exports.createList = async (req, res) => {
  try {
    const List = await TodoList.create(req.body);
    res.status(200).json({ message: "List successfully added", List });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getList = async (req, res) => {
  try {
    const Lists = await TodoList.find();

    if (!Lists || !Lists.length) {
      res.status(404).json({ error: "No items found" });
    }

    res.status(200).json({ message: "Total todo list", Lists });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateList = async (req, res) => {
  try {
    const UpdatedList = await TodoList.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!UpdatedList)
      return res.status(404).json({ error: "List not updated" });

    res.status(200).json({
      message: "List updated successfully",
      UpdatedList,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteList = async (req, res) => {
  try {
    const List = await TodoList.findByIdAndDelete(req.params.id);
    if (!List) return res.status(404).json({ error: "Listnot found" });
    res.status(200).json({ message: "List deleted successfully", List });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
