const mongoose = require("mongoose");

//define the models that how data is stored in the excel sheet by MaterialityAssessment

const MaterialityFactorSchema = new mongoose.Schema({
    ESGcategory : {type :String},
    Subtopic : {type :String},
    Metric : {type :String},
    Type : {type : String},
    UnitFormat : {type : String},
    DataSource : {type : String},
    Frequency : {type : String},
    LinkedSDGs : {type : String},
    SDGDescription : {type : String},
})

module.exports = mongoose.model("MaterialityFactor",MaterialityFactorSchema);