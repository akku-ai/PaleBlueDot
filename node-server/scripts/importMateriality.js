const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env")});

const mongoose = require("mongoose");
const xlsx = require("xlsx");
const MaterialityFactor = require("../models/MaterialityFactor");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI , {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        } );
        console.log("MongoDB connected");
    } catch(error) {
        console.error("connection error" ,error);
        process.exit(1);
    }
};

const importMaterialityData = async () => {
    try {
        const filePath = "./Data/Materility-Assessment.xlsx";
        const workbook = xlsx.readFile(filePath);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];

        const jsonData = xlsx.utils.sheet_to_json(sheet,{
            defval: "",
            blankrows: false,
        });

        const data = jsonData.map((row) => ({
            ESGcategory : row["ESG Category"],
            Subtopic : row["Subtopic"],
            Metric : row["Metric"],
            Type : row["Type"],
            UnitFormat : row["Unit/Format"],
            DataSource : row["Data Source"],
            Frequency : row["Frequency"], 
             LinkedSDGs: row["LinkedSDGs"],
            SDGDescription: row["SDGDescription"]
                }));

        await MaterialityFactor.deleteMany({});
        await MaterialityFactor.insertMany(data);
        console.log("materiality data imported successfully");
        process.exit();
    } catch(error) {
        console.error("error importing data:",error);
        process.exit(1);
    }

};

connectDB().then(importMaterialityData);