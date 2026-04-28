const slugify = require('slugify');
const db = require('../../database/db.config');
const Post = db.posts;

// CREATE
exports.create = (req, res) => {
  const { title, content, author, slug, tags } = req.body;

  if (!title || !content || !author || !slug) {
    return res.status(400).send({
      message: 'content can not be empty'
    });
  }

  const sluge = slugify(slug, '-');

  const newPost = new Post({
    title: title,
    content: content,
    author: author,
    slug: sluge,
    tags: tags
  });

  newPost.save(newPost)
    .then(() => {
      res.status(200).send({
        message: 'successfully created post'
      });
    })
    .catch(err => {
      console.log(err);
      res.status(500).send({
        message: err.message || 'Some error occurred while creating the post.'
      });
    });
};

// READ ALL
exports.findAll = (req, res) => {
  Post.find({})
    .then((data) => {
      res.send(data);
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({
        message: err.message || 'Some error occurred while retrieving posts.'
      });
    });
};

// READ ONE
exports.findOne = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).send({ 
      message: "content is required" 
    });
  }

  Post.findById(id)
    .then((data) => {
      if (!data) {
        return res.status(404).send({ message: "Post not found" });
      }
      res.send(data);
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({
        message: err.message || 'Error retrieving post with id=' + id
      });
    });
};

// UPDATE
exports.update = (req, res) => {
  const id = req.params.id;
  const { title, content } = req.body;

  if (!id || !title || !content) {
    return res.status(400).send({ 
      message: "content is required" 
    });
  }

  Post.findByIdAndUpdate(
    id,
    { title: title, content: content },
    { new: true }
  )
    .then((data) => {
      if (!data) {
        return res.status(404).send({ 
          message: `Cannot update Post with id=${id}` 
        });
      }
      res.status(200).send({ 
        message: 'Post was successfully updated' 
      });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({
        message: err.message || 'Error updating post with id=' + id
      });
    });
};

// DELETE
exports.delete = (req, res) => {
  const id = req.params.id;

  if (!id) {
    return res.status(400).send({ 
      message: "content is required" 
    });
  }

  Post.findByIdAndDelete(id)
    .then((data) => {
      if (!data) {
        return res.status(404).send({ 
          message: "Post not found" 
        });
      }
      res.status(200).send({ 
        message: "Post was successfully deleted" 
      });
    })
    .catch((err) => {
      console.log(err);
      res.status(500).send({
        message: err.message || 'Could not delete post with id=' + id
      });
    });
};