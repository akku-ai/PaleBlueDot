
const mongoose = require("mongoose");

//define the models that how data is stored in the excel sheet by ConversionFactor

const ConversionFactorSchema = new mongoose.Schema({
    id: {type: String},
    scope: {type: String},
    level1: {type: String},
    level2: {type: String},
    level3: {type: String},
    level4: {type: String},
    ColumnText: {type: String},
    uom: {type: String},
    ghgUnit: {type: String},
    conversionFactor: {type: Number, default:null },
});

module.exports =mongoose.model("ConversionFactor", ConversionFactorSchema);

