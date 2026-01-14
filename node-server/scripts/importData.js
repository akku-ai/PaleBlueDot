const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
console.log(" Loaded MONGO_URI:");

const mongoose = require("mongoose");
const xlsx = require("xlsx");
const ConversionFactor = require("../models/ConversionFactor");

/*Connect to your MongoDB database

Read an Excel file containing GHG conversion factors

Convert each row into a structured JSON object based on your schema

Clear the old data (if any)

Insert the new records into the conversionfactors collection

 */

//connect to mongodb
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI ,{
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Mongodb connected");
    }catch(error){
        console.error("mongodb connection error:", error);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        //read the excel file
        const workbook =xlsx.readFile(
            "./Data/ghg-conversion-factors-2025-flat-format.xlsx"
        );
        const sheetName = workbook.SheetNames[1];
        const worksheet = workbook.Sheets[sheetName];
        //skip the first 5  rows so that row 6 becomes the first row of json data
        const jsonData = xlsx.utils.sheet_to_json(worksheet, {
            range: 5,             // skip first 5 rows
            defval: "",           // default value for empty cells
            blankrows: false,     // skip blank rows
          });
       // console.log("Headers available in row 6:");
       // console.log(Object.keys(jsonData[0])); // log a sample row to check the keys
    


        //map each row to document matching the conversion factor schema
        //use the exact header names as prinetd the in your console
        const dataToImport = jsonData.map((row)=> {
            let conversionFactorValue = parseFloat(row["GHG Conversion Factor 2024"]);
            if(isNaN(conversionFactorValue)){
                conversionFactorValue = null;
            }

            return{
                id: new mongoose.Types.ObjectId().toString(),//generate the new unique id
                scope: row["Scope"] || null,
                level1: row["Level 1"] ||null,
                level2: row["Level 2"] ||null,
                level3: row["Level 3"] ||null,
                level4: row["Level 4"] ||null, // if this colum exists
                ColumnText: row["Column Text"]?.trim() || "N/A",
                uom: row["UOM"] || null,
                ghgUnit: row["GHG/Unit"] || null,
                conversionFactor: conversionFactorValue,
            };
        });

        //optional: clear existing data in the collection before importing
        await ConversionFactor.deleteMany({});
        //Insert all documents into Mongodb
        await ConversionFactor.insertMany(dataToImport);
        console.log("Data Imported Sucessfully");
        process.exit();
    } catch(error){
        console.error("Error during import:",error);
        process.exit(1);
    }
        }
    
connectDB().then(importData);