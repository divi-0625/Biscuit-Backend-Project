const mongoose = require("mongoose");

const Biscuitschema = new mongoose.Schema({
	name: { type: String },
	price: { type: String },
	discountedprice: { type: String },
	category: { type: String }
}, { collection: 'Biscuit' });

module.exports = mongoose.model('Biscuit', Biscuitschema);



