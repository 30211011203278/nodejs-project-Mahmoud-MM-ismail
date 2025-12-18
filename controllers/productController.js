const Product = require("../models/Product");

exports.index = async (req, res) => {
  const search = req.query.search;
  let products;

  if (search) {
    products = await Product.find({ $text: { $search: search } });
  } else {
    products = await Product.find();
  }

  res.render("products/index", { products });
};

exports.newForm = (req, res) => {
  res.render("products/new");
};

exports.create = async (req, res) => {
  await Product.create(req.body);
  res.redirect("/products");
};

exports.editForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.render("products/edit", { product });
};

exports.update = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.redirect("/products");
};

exports.delete = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect("/products");
};
