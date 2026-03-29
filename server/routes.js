const express = require("express");
const { ObjectId } = require("mongodb");
const { getCollection } = require("./database");

const router = express.Router();

const serializeTodo = (todo) => ({
  ...todo,
  _id: todo._id.toString(),
});

const getTodoId = (id) => {
  if (!ObjectId.isValid(id)) {
    return null;
  }

  return new ObjectId(id);
};

// GET /todos
router.get("/todos", async (req, res) => {
  try {
    const collection = getCollection();
    const todos = await collection.find({}).toArray();

    res.status(200).json(todos.map(serializeTodo));
  } catch (error) {
    res.status(500).json({ mssg: error.message });
  }
});

// POST /todos
router.post("/todos", async (req, res) => {
  try {
    const collection = getCollection();
    const { todo } = req.body;

    const normalizedTodo =
      typeof todo === "string" ? todo : JSON.stringify(todo);

    const newTodo = await collection.insertOne({
      todo: normalizedTodo,
      status: false,
    });

    res.status(201).json({
      todo: normalizedTodo,
      status: false,
      _id: newTodo.insertedId.toString(),
    });
  } catch (error) {
    res.status(500).json({ mssg: error.message });
  }
});

// DELETE /todos/:id
router.delete("/todos/:id", async (req, res) => {
  try {
    const collection = getCollection();
    const _id = getTodoId(req.params.id);

    if (!_id) {
      return res.status(400).json({ mssg: "invalid id" });
    }

    const deletedTodo = await collection.deleteOne({ _id });

    res.status(200).json(deletedTodo);
  } catch (error) {
    res.status(500).json({ mssg: error.message });
  }
});

// PUT /todos/:id
router.put("/todos/:id", async (req, res) => {
  try {
    const collection = getCollection();
    const _id = getTodoId(req.params.id);
    const { status } = req.body;

    if (!_id) {
      return res.status(400).json({ mssg: "invalid id" });
    }

    if (typeof status !== "boolean") {
      return res.status(400).json({ mssg: "invalid status" });
    }

    const updatedTodo = await collection.updateOne(
      { _id },
      { $set: { status: !status } }
    );

    res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ mssg: error.message });
  }
});

module.exports = router;
