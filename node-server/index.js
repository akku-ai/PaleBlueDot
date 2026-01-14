const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');
const nodemailer = require("nodemailer");
const bcrypt = require('bcrypt');
const PDFDocument = require('pdfkit');
require('dotenv').config();
const fs = require('fs');
//const stripe = require("stripe")(process.env.STRIPE_SECRET);
const {generatePDF} = require('./ReportMaster'); // Import the utility
const {generatePDFLite} = require('./ReportLite'); // Import the utility
const {generatePDFGrowth} = require('./ReportGrowth'); // Import the utility

main().catch(err => console.log(err));

async function main() {
  const mongoUri = process.env.MONGO_URI; // Get the connection string from the .env file

  await mongoose.connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('DB connected');
}

main().catch(err => console.log(err));


const userSchema = new mongoose.Schema({
  
options:[String],
industryName : String,
industryEmail : { type: String},
userEmail : String,
chemicalsUsed : String,
industryLocation : String,
chemicalsUsed:String,
CompanyHeadquarters:String,
CoreProducts:String,
CompanyWebsite:String,
companyInfo :String,
aiGeneratedCons :String,
industryName1 : String,
industryEmail1 : { type: String},
chemicalsUsed1 : String,
industryLocation1 : String,
chemicalsUsed1:String,
CompanyHeadquarters1:String,
CoreProducts1:String,
CompanyWebsite1:String,
companyInfo1 :String,
environmentCategoryLite :String,
environmentSubCategoryLite :String,
socialCategoryLite :String,
socialSubCategoryLite :String,
governanceCategoryLite :String,
governanceSubCategoryLite :String,
scope1Inputs: [
    {
       aspect: { type: String },
  secondOption: { type: String },
  subSpecificType: { type: String },
  columnText: { type: String },
  uom1: { type: String },
  type: { type: String },
  enterValue: { type: String }, 
   calculatedFootprint: { type: Number }, 
    }
  ],
  scope2Inputs: [
    {
       aspect2: { type: String },
  thirdOption: { type: String },
  subSpecificTypeS2: { type: String },
  columnTextS2: { type: String },
  uom2: { type: String },
  typeS2: { type: String },
  enterValue91: { type: String }, 
   calculatedFootprint2: { type: Number }, 
    }
  ],
 scope3Inputs: [
    {
       aspect3: { type: String },
  fourthOption: { type: String },
  subSpecificTypeS3: { type: String },
  columnTextS3: { type: String },
  uom3: { type: String },
  typeS3: { type: String },
  enterValue92: { type: String }, 
   calculatedFootprint3: { type: Number }, 
    }
  ],
  MAEInputs:[
    {
environmentCategory :{ type: String},
environmentSubCategory :{ type : String},
M1storeSDGs: { type: String },
M1storeSDGdisc: { type: String },
stakeholderImportance: { type: String },
businessImpact: { type: String },

    }
  ],
   MASInputs:[
    {

socialCategory :{ type: String},
socialSubCategory :{ type: String},
M2storeSDGs: { type: String },
M2storeSDGdisc: { type: String },
stakeholderImportance: { type: String },
businessImpact: { type: String },

    }
  ],
   MAGInputs:[
    {
governanceCategory :{ type: String},
governanceSubCategory :{ type: String},
M3storeSDGs: { type: String },
M3storeSDGdisc: { type: String },
stakeholderImportance: { type: String },
businessImpact: { type: String },
    }
  ],

  scope1GrowthInputs: [
    {
       aspectGrowth: { type: String },
  secondOptionGrowth: { type: String },
  subSpecificTypeGrowth: { type: String },
  columnTextGrowth: { type: String },
  uom1Growth: { type: String },
  typeGrowth: { type: String },
  enterValue200: { type: String }, 
   calculatedGrowthFootprint: { type: Number }, 
    }
  ],
  scope2GrowthInputs: [
    {
       aspect2Growth: { type: String },
  thirdOptionGrowth: { type: String },
  subSpecificTypeS2Growth: { type: String },
  columnTextS2Growth: { type: String },
  uom2Growth: { type: String },
  typeS2Growth: { type: String },
  enterValue291: { type: String }, 
   calculatedGrowthFootprint2: { type: Number }, 
    }
  ],
  
  
  scope3GrowthInputs: [
    {
       aspect3Growth: { type: String },
  fourthOptionGrowth: { type: String },
  subSpecificTypeS3Growth: { type: String },
  columnTextS3Growth: { type: String },
  uom3Growth: { type: String },
  typeS3Growth: { type: String },
  enterValue292: { type: String }, 
   calculatedGrowthFootprint3: { type: Number }, 
    }
  ],

    MGEInputs:[
    {
environmentCategoryGrowth :{ type: String},
environmentSubCategoryGrowth :{ type : String},
G1storeSDGs: { type: String },
    G1storeSDGdisc: { type: String },
stakeholderImportance: { type: String },
businessImpact: { type: String },
    }
  ],
    MGSInputs:[
    {
socialCategoryGrowth :{ type: String},
socialSubCategoryGrowth :{ type : String},
G2storeSDGs: { type: String },
    G2storeSDGdisc: { type: String },
    stakeholderImportance: { type: String },
businessImpact: { type: String },

    }
  ],
    MGGInputs:[
    {
governanceCategoryGrowth :{ type: String},
governanceSubCategoryGrowth :{ type : String},
G3storeSDGs: { type: String },
    G3storeSDGdisc: { type: String },
    stakeholderImportance: { type: String },
businessImpact: { type: String },

    }
  ],

aspectLite :String,
secondOptionLite :String,
uom1Lite :String,
uom2Lite :String,
uom3Lite :String,
enterValue100 : String,
aspect2Lite :String,
thirdOptionLite :String,
enterValue191 : String,
aspect3Lite :String,
fourthOptionLite :String,
enterValue192 : String,
typeLite :String,
subSpecificTypeLite  :String,
typeS2Lite  :String,
subSpecificTypeS2Lite  :String,
typeS3Lite  :String,
subSpecificTypeS3Lite  :String,
environmentFootprintLite : String,
environmentFootprint2Lite : String,
environmentFootprint3Lite : String,
enterValue161 : String,
enterValue162 : String,
enterValue163 : String,
enterValue164 : String,
enterValue165 : String,
enterValue166 : String,
enterValue111: String,
enterValue112: String,
enterValue113: String,
enterValue114: String,
enterValue115: String,
enterValue116: String,
enterValue117: String,
enterValue118: String,
enterValue119: String,
enterValue120: String,
enterValue121: String,
enterValue122: String,
enterValue123: String,
enterValue124: String,
enterValue125: String,
enterValue126: String,
enterValue131: String,
enterValue132: String,
enterValue133: String,
enterValue134: String,
enterValue135: String,
enterValue136: String,
enterValue137: String,
enterValue138: String,
enterValue139: String,
enterValue140: String,
enterValue141: String,
enterValue142: String,
enterValue143: String,
enterValue144: String,
enterValue151: String,
enterValue152: String,
enterValue153: String,
enterValue154: String,
aiGeneratedConsLite :String,
companyInfoLite:String,



industryName2 : String,
industryEmail2 : { type: String},
chemicalsUsed2 : String,
industryLocation2 : String,
chemicalsUsed2:String,
CompanyHeadquarters2:String,
CoreProducts2:String,
CompanyWebsite2:String,
companyInfo2 :String,
companyInfoGrowth:String,
aiGeneratedConsGrowth:String,
environmentFootprintGrowth : String,
environmentFootprint2Growth : String,
environmentFootprint3Growth : String,
enterValue261 : String,
enterValue262 : String,
enterValue263 : String,
enterValue264 : String,
enterValue265 : String,
enterValue266 : String,
enterValue211: String,
enterValue212: String,
enterValue213: String,
enterValue214: String,
enterValue215: String,
enterValue216: String,
enterValue217: String,
enterValue218: String,
enterValue219: String,
enterValue220: String,
enterValue221: String,
enterValue222: String,
enterValue223: String,
enterValue224: String,
enterValue225: String,
enterValue226: String,
enterValue231: String,
enterValue232: String,
enterValue233: String,
enterValue234: String,
enterValue235: String,
enterValue236: String,
enterValue237: String,
enterValue238: String,
enterValue239: String,
enterValue240: String,
enterValue241: String,
enterValue242: String,
enterValue243: String,
enterValue244: String,
enterValue251: String,
enterValue252: String,
enterValue253: String,
enterValue254: String,



aspect2 :String,
thirdOption :String,
enterValue91 : String,
type :String,
subSpecificType :String,
typeS2 :String,
subSpecificTypeS2 :String,
typeS3 :String,
subSpecificTypeS3 :String,
aspect3 :String,
fourthOption :String,
enterValue92 : String,
aspect :String,
secondOption :String,
columnText :String,
columnTextS2 :String,
columnTextS3 :String,
uom1 :String,
uom2 :String,
uom3 :String,
enterValue : String,
enterValue1 : String,
environmentCategory :String,
environmentSubCategory :String,
enterValue2 :String,
socialCategory :String,
socialSubCategory :String,
enterValue3: String,
governanceCategory :String,
governanceSubCategory :String,
enterValue10: [String],
enterValue11: String,
enterValue12: String,
enterValue13: String,
enterValue14: String,
enterValue15: String,
enterValue16: String,
enterValue17: String,
enterValue18: String,
enterValue19: String,
enterValue20: String,
enterValue21: String,
enterValue22: String,
enterValue23: String,
enterValue24: String,
enterValue25: String,
enterValue26: String,
enterValue31: String,
enterValue32: String,
enterValue33: String,
enterValue34: String,
enterValue35: String,
enterValue36: String,
enterValue37: String,
enterValue38: String,
enterValue39: String,
enterValue40: String,
enterValue41: String,
enterValue42: String,
enterValue43: String,
enterValue44: String,
enterValue51: String,
enterValue52: String,
enterValue53: String,
enterValue54: String,
enterValue61 : String,
enterValue62 : String,
enterValue63 : String,
enterValue64 : String,
enterValue65 : String,
enterValue66 : String,
environmentFootprint : String,
environmentFootprint2 : String,
environmentFootprint3 : String,
aiGeneratedCons:String,
customText: String,
customTextGrowth: String,

  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt
  }
);

  const userRegisterSchema = new mongoose.Schema({
    name: String,
    email: { type: String ,required:true ,unique:true},
    password: String
  });

  const User = mongoose.model('User',userSchema);
 
  const userRegister = mongoose.model('Register', userRegisterSchema);

const server = express();

server.use(cors());
server.use(bodyParser.json({ limit: '10mb' }));
server.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));


//saves the form data to the databse
server.post('/demo', async (req ,res )=> {
  
    let user = new User();

    console.log("scope1Inputs:", req.body.scope1Inputs);
  console.log("typeof scope1Inputs:", typeof req.body.scope1Inputs);
 user.scope1Inputs =  req.body.scope1Inputs;
  user.scope2Inputs =  req.body.scope2Inputs;
   user.scope3Inputs =  req.body.scope3Inputs;
   user.MAEInputs = req.body.MAEInputs;
   user.MASInputs = req.body.MASInputs;
   user.MAGInputs = req.body.MAGInputs;
  user.scope1GrowthInputs =  req.body.scope1GrowthInputs;
  user.scope2GrowthInputs =  req.body.scope2GrowthInputs;
  user.scope3GrowthInputs =  req.body.scope3GrowthInputs;
  user.MGEInputs = req.body.MGEInputs;
  user.MGSInputs = req.body.MGSInputs;
  user.MGGInputs = req.body.MGGInputs;
user.options = req.body.options;
user.industryName = req.body.industryName;
user.industryEmail = req.body.industryEmail;
user.industryLocation = req.body.industryLocation;
user.chemicalsUsed = req.body.chemicalsUsed;
user.CoreProducts = req.body.CoreProducts;
user.CompanyWebsite = req.body.CompanyWebsite;
user.CompanyHeadquarters = req.body.CompanyHeadquarters;
user.companyInfo =req.body.companyInfo;
user.aiGeneratedCons =req.body.aiGeneratedCons;
user.industryName1 = req.body.industryName1;
user.industryEmail1 = req.body.industryEmail1;
user.chemicalsUsed1 = req.body.chemicalsUsed1;
user.industryLocation1 = req.body.industryLocation1;
user.chemicalsUsed1 = req.body.chemicalsUsed1;
user.CoreProducts1 = req.body.CoreProducts1;
user.CompanyWebsite1 = req.body.CompanyWebsite1;
user.CompanyHeadquarters1 = req.body.CompanyHeadquarters1;
user.companyInfo1 =req.body.companyInfo1;
user.environmentCategoryLite = req.body.environmentCategoryLite;
user.environmentSubCategoryLite = req.body.environmentSubCategoryLite;
user.socialCategoryLite = req.body.socialCategoryLite;
user.socialSubCategoryLite = req.body.socialSubCategoryLite;
user.governanceCategoryLite = req.body.governanceCategoryLite;
user.governanceSubCategoryLite = req.body.governanceSubCategoryLite;
user.aspectLite = req.body.aspectLite;
user.uom1Lite = req.body.uom1Lite;
user.uom2Lite = req.body.uom2Lite;
user.uom3Lite = req.body.uom3Lite;
user.secondOptionLite =req.body.secondOptionLite;
user.enterValue100 = req.body.enterValue100;
user.aspect2Lite = req.body.aspect2Lite;
user.thirdOptionLite =req.body.thirdOptionLite;
user.enterValue191 = req.body.enterValue191;
user.aspect3Lite = req.body.aspect3Lite;
user.fourthOptionLite =req.body.fourthOptionLite;
user.enterValue192 = req.body.enterValue192;
user.typeS2Lite = req.body.typeS2Lite;
user.subSpecificTypeS2Lite = req.body.subSpecificTypeS2Lite;
user.typeS3Lite = req.body.typeS3Lite;
user.subSpecificTypeS3Lite = req.body.subSpecificTypeS3Lite;
user.typeLite = req.body.typeLite;
user.subSpecificLite = req.body.subSpecificLite;
user.environmentFootprintLite = req.body.environmentFootprintLite;
user.environmentFootprint2Lite = req.body.environmentFootprint2Lite;
user.environmentFootprint3Lite = req.body.environmentFootprint3Lite;
user.enterValue161 = req.body.enterValue161;
user.enterValue162 = req.body.enterValue162;
user.enterValue163 = req.body.enterValue163;
user.enterValue164 = req.body.enterValue164;
user.enterValue165 = req.body.enterValue165;
user.enterValue166 = req.body.enterValue166;
user.enterValue111 = req.body.enterValue111;
user.enterValue112 = req.body.enterValue112;
user.enterValue113 = req.body.enterValue113;
user.enterValue114 = req.body.enterValue114;
user.enterValue115 = req.body.enterValue115;
user.enterValue116 = req.body.enterValue116;
user.enterValue117 = req.body.enterValue117;
user.enterValue118 = req.body.enterValue118;
user.enterValue119 = req.body.enterValue119;
user.enterValue120 = req.body.enterValue120;
user.enterValue121 = req.body.enterValue121;
user.enterValue122 = req.body.enterValue122;
user.enterValue123 = req.body.enterValue123;
user.enterValue124 = req.body.enterValue124;
user.enterValue125 = req.body.enterValue125;
user.enterValue126 = req.body.enterValue126;
user.enterValue131 = req.body.enterValue131;
user.enterValue132 = req.body.enterValue132;
user.enterValue133 = req.body.enterValue133;
user.enterValue134 = req.body.enterValue134;
user.enterValue135 = req.body.enterValue135;
user.enterValue136 = req.body.enterValue136;
user.enterValue137 = req.body.enterValue137;
user.enterValue138 = req.body.enterValue138;
user.enterValue139 = req.body.enterValue139;
user.enterValue140 = req.body.enterValue140;
user.enterValue141 = req.body.enterValue141;
user.enterValue142 = req.body.enterValue142;
user.enterValue143 = req.body.enterValue143;
user.enterValue144 = req.body.enterValue144;
user.enterValue151 = req.body.enterValue151;
user.enterValue152 = req.body.enterValue152;
user.enterValue153 = req.body.enterValue153;
user.enterValue154 = req.body.enterValue154;
user.aiGeneratedConsLite = req.body.aiGeneratedConsLite;
user.companyInfoLite = req.body.companyInfoLite;



user.industryName2 = req.body.industryName2;
user.industryEmail2 = req.body.industryEmail2;
user.chemicalsUsed2 = req.body.chemicalsUsed2;
user.companyInfoGrowth = req.body.companyInfoGrowth;
user.industryLocation2 = req.body.industryLocation2;
user.chemicalsUsed2 = req.body.chemicalsUsed2;
user.CoreProducts2 = req.body.CoreProducts2;
user.CompanyWebsite2 = req.body.CompanyWebsite2;
user.CompanyHeadquarters2 = req.body.CompanyHeadquarters2;
user.companyInfo2 =req.body.companyInfo2;
user.aiGeneratedConsGrowth = req.body.aiGeneratedConsGrowth;
user.S2 = req.body.S2;
user.subSpecificType = req.body.subSpecificType;
user.environmentFootprintGrowth = req.body.environmentFootprintGrowth;
user.environmentFootprint2Growth = req.body.environmentFootprint2Growth;
user.environmentFootprint3Growth = req.body.environmentFootprint3Growth;
user.enterValue261 = req.body.enterValue261;
user.enterValue262 = req.body.enterValue262;
user.enterValue263 = req.body.enterValue263;
user.enterValue264 = req.body.enterValue264;
user.enterValue265 = req.body.enterValue265;
user.enterValue266 = req.body.enterValue266;
user.enterValue211 = req.body.enterValue211;
user.enterValue212 = req.body.enterValue212;
user.enterValue213 = req.body.enterValue213;
user.enterValue214 = req.body.enterValue214;
user.enterValue215 = req.body.enterValue215;
user.enterValue216 = req.body.enterValue216;
user.enterValue217 = req.body.enterValue217;
user.enterValue218 = req.body.enterValue218;
user.enterValue219 = req.body.enterValue219;
user.enterValue220 = req.body.enterValue220;
user.enterValue221 = req.body.enterValue221;
user.enterValue222 = req.body.enterValue222;
user.enterValue223 = req.body.enterValue223;
user.enterValue224 = req.body.enterValue224;
user.enterValue225 = req.body.enterValue225;
user.enterValue226 = req.body.enterValue226;
user.enterValue231 = req.body.enterValue231;
user.enterValue232 = req.body.enterValue232;
user.enterValue233 = req.body.enterValue233;
user.enterValue234 = req.body.enterValue234;
user.enterValue235 = req.body.enterValue235;
user.enterValue236 = req.body.enterValue236;
user.enterValue237 = req.body.enterValue237;
user.enterValue238 = req.body.enterValue238;
user.enterValue239 = req.body.enterValue239;
user.enterValue240 = req.body.enterValue240;
user.enterValue241 = req.body.enterValue241;
user.enterValue242 = req.body.enterValue242;
user.enterValue243 = req.body.enterValue243;
user.enterValue244 = req.body.enterValue244;
user.enterValue251 = req.body.enterValue251;
user.enterValue252 = req.body.enterValue252;
user.enterValue253 = req.body.enterValue253;
user.enterValue254 = req.body.enterValue254;





user.enterValue92 = req.body.enterValue92;
user.enterValue1 = req.body.enterValue1;

user.enterValue2 = req.body.enterValue2;

user.enterValue3 = req.body.enterValue3;

user.enterValue11 = req.body.enterValue11;
user.enterValue12 = req.body.enterValue12;
user.enterValue13 = req.body.enterValue13;
user.enterValue14 = req.body.enterValue14;
user.enterValue15 = req.body.enterValue15;
user.enterValue16 = req.body.enterValue16;
user.enterValue17 = req.body.enterValue17;
user.enterValue18 = req.body.enterValue18;
user.enterValue19 = req.body.enterValue19;
user.enterValue20 = req.body.enterValue20;
user.enterValue21 = req.body.enterValue21;
user.enterValue22 = req.body.enterValue22;
user.enterValue23 = req.body.enterValue23;
user.enterValue24 = req.body.enterValue24;
user.enterValue25 = req.body.enterValue25;
user.enterValue26 = req.body.enterValue26;
user.enterValue31 = req.body.enterValue31;
user.enterValue32 = req.body.enterValue32;
user.enterValue33 = req.body.enterValue33;
user.enterValue34 = req.body.enterValue34;
user.enterValue35 = req.body.enterValue35;
user.enterValue36 = req.body.enterValue36;
user.enterValue37 = req.body.enterValue37;
user.enterValue38 = req.body.enterValue38;
user.enterValue39 = req.body.enterValue39;
user.enterValue40 = req.body.enterValue40;
user.enterValue41 = req.body.enterValue41;
user.enterValue42 = req.body.enterValue42;
user.enterValue43 = req.body.enterValue43;
user.enterValue44 = req.body.enterValue44;
user.enterValue51 = req.body.enterValue51;
user.enterValue52 = req.body.enterValue52;
user.enterValue53 = req.body.enterValue53;
user.enterValue54 = req.body.enterValue54;
user.enterValue61 = req.body.enterValue61;
user.enterValue62 = req.body.enterValue62;
user.enterValue63 = req.body.enterValue63;
user.enterValue64 = req.body.enterValue64;
user.enterValue65 = req.body.enterValue65;
user.enterValue66 = req.body.enterValue66;
user.aiGeneratedCons = req.body.aiGeneratedCons;
user.customText = req.body.customText;
user.customTextGrowth = req.body.customTextGrowth;
console.log("User to be saved:", user);

   const doc =  await user.save();
   console.log(doc); // Logs createdAt and updatedAt fields automatically
   res.status(201).json(doc); // Returns document with timestamp
})

//saves the new user name email and all data
server.post('/register', async (req, res) => {
    let register = new userRegister();
    register.name = req.body.name;
    register.email = req.body.email;
    register.password = req.body.password;
    register.passwordConfirm = req.body.passwordConfirm;
    try {
        const { name, email, password } = req.body; // No need to destructure confirmPassword
         // Check if email already exists
         const existingUser = await userRegister.findOne({ email: req.body.email });
         if (existingUser) {
             return res.status(401).json({ message: 'Email already exists' });
         }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new userRegister({ name, email, password: hashedPassword });
        await user.save();
        res.send({ message: 'Registration successful' });
    } catch (err) {
        console.error('Error registering user:', err);
        res.status(500).send({ message: 'Error registering user' });
    }
});

  //authenticate user while login
  
server.post('/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      console.log(`Attempting login with email: ${email}`);
      
      // Check if the user exists in the registers collection
      const user = await userRegister.findOne({ email });
      if (user) {
        const isValid = await bcrypt.compare(password, user.password);
        if (isValid) {
          console.log(`Login successful for email: ${email}`);
          
          // Check if additional data is present in the User collection
          const userData = await User.findOne({ industryEmail: email });
  
          // Send back both the basic user info and additional user data (if it exists)
          res.json({
            message: 'Login successful',
            user: {
              name: user.name, // Use name from userRegister
              email: user.email
            },
            userData: userData || null // If no additional data, return null
          });
        } else {
          console.log(`Invalid password for email: ${email}`);
          res.status(401).json({ message: 'Invalid email or password' });
        }
      } else {
        console.log(`No user found with email: ${email}`);
        res.status(401).json({ message: 'Invalid email or password' });
      }
    } catch (err) {
      console.error('Error logging in:', err);
      res.status(500).json({ message: 'Error logging in' });
    }
  });

  const { GridFSBucket } = require("mongodb");

  const reportSchema = new mongoose.Schema({
      fileId: mongoose.Schema.Types.ObjectId, // GridFS file ID
      industryEmail: { type: String, },
      createdAt: { type: Date, default: Date.now }, // Timestamp
  });
  
  const Report = mongoose.model("Report", reportSchema);
  
  

  server.post('/download-pdf', async (req, res) => {
      const { industryEmail } = req.body;
  
      if (!industryEmail) {
          return res.status(400).json({ message: 'Industry email is required' });
      }
  
      try {
          // Fetch company data
          const companyData = await User.findOne({ industryEmail }).sort({ createdAt: -1 });
  
          if (!companyData) {
              return res.status(404).json({ message: 'Company information not found' });
          }
  
          // Generate PDF as a Buffer
          const pdfBuffer = await generatePDF(companyData._doc);
  
          // Upload the PDF to GridFS without saving locally
          const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "pdfs" });
          const uploadStream = bucket.openUploadStream(`ESG_Report_${Date.now()}.pdf`);
  
          uploadStream.end(pdfBuffer); // Upload buffer to GridFS
  
          uploadStream.on("finish", async () => {
              console.log(`PDF uploaded to GridFS with fileId: ${uploadStream.id}`);
  
              // Save reference in Report collection
              const report = new Report({ fileId: uploadStream.id, industryEmail});
              await report.save();
  
              console.log("Report metadata saved to database:", report);
  
              // Send the PDF as a download
              res.setHeader("Content-Type", "application/pdf");
              res.setHeader("Content-Disposition", `attachment; filename="ESG_Report.pdf"`);
              res.send(pdfBuffer); // Send the PDF buffer directly
          });
  
          uploadStream.on("error", (err) => {
              console.error('Error uploading file to GridFS:', err);
              res.status(500).send('Error uploading file to GridFS');
          });
      } catch (error) {
          console.error('Error generating PDF:', error);
          res.status(500).json({ message: 'Error generating PDF' });
      }
  });
  
  
  server.get('/retrieve-pdf/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "pdfs" });

        res.set("Content-Type", "application/pdf");

        // Open a download stream for the file in GridFS
        bucket.openDownloadStream(new mongoose.Types.ObjectId(id)).pipe(res);
    } catch (error) {
        console.error("Error retrieving PDF from GridFS:", error);
        res.status(500).send("Error retrieving PDF");
    }
});


  
  

//make,save and send esg report pdf into database and send it to frontend(Lite)


  const reportSchemaLite = new mongoose.Schema({
      fileId: mongoose.Schema.Types.ObjectId, // GridFS file ID
      industryEmail1 :{ type :String},
      createdAt: { type: Date, default: Date.now }, // Timestamp
  });
  
  const ReportLite = mongoose.model("ReportLite", reportSchemaLite);
  
  

  server.post('/download-pdfLite', async (req, res) => {
      const { industryEmail1 } = req.body;
  
      if (!industryEmail1) {
          return res.status(400).json({ message: 'Industry email is required' });
      }
  
      try {
          // Fetch company data
          const companyData = await User.findOne({ industryEmail1 }).sort({ createdAt: -1 });
  
          if (!companyData) {
              return res.status(404).json({ message: 'Company information not found' });
          }
  
          // Generate PDF as a Buffer
          const pdfBuffer = await generatePDFLite(companyData._doc);
  
          // Upload the PDF to GridFS without saving locally
          const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "pdfs" });
          const uploadStream = bucket.openUploadStream(`ESG_Report_${Date.now()}.pdf`);
  
          uploadStream.end(pdfBuffer); // Upload buffer to GridFS
  
          uploadStream.on("finish", async () => {
              console.log(`PDF uploaded to GridFS with fileId: ${uploadStream.id}`);
  
              // Save reference in Report collection
              const report = new ReportLite({ fileId: uploadStream.id,industryEmail1 });
              await report.save();
  
              console.log("Report metadata saved to database:", report);
  
              // Send the PDF as a download
              res.setHeader("Content-Type", "application/pdf");
              res.setHeader("Content-Disposition", `attachment; filename="ESG_Report.pdf"`);
              res.send(pdfBuffer); // Send the PDF buffer directly
          });
  
          uploadStream.on("error", (err) => {
              console.error('Error uploading file to GridFS:', err);
              res.status(500).send('Error uploading file to GridFS');
          });
      } catch (error) {
          console.error('Error generating PDF:', error);
          res.status(500).json({ message: 'Error generating PDF' });
      }
  });
  
  
  server.get('/retrieve-pdfLite/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "pdfs" });

        res.set("Content-Type", "application/pdf");

        // Open a download stream for the file in GridFS
        bucket.openDownloadStream(new mongoose.Types.ObjectId(id)).pipe(res);
    } catch (error) {
        console.error("Error retrieving PDF from GridFS:", error);
        res.status(500).send("Error retrieving PDF");
    }
});


  

//make ,save and send esg report pdf into database and send it to frontend(Growth)
const reportSchemaGrowth = new mongoose.Schema({
  fileId: mongoose.Schema.Types.ObjectId, // GridFS file ID
  industryEmail2 : {type :String},
  createdAt: { type: Date, default: Date.now }, // Timestamp
});

const ReportGrowth = mongoose.model("ReportGrowth", reportSchemaGrowth);



server.post('/download-pdfGrowth', async (req, res) => {
  const { industryEmail2 } = req.body;

  if (!industryEmail2) {
      return res.status(400).json({ message: 'Industry email is required' });
  }

  try {
      // Fetch company data
      const companyData = await User.findOne({ industryEmail2 }).sort({ createdAt: -1 });

      if (!companyData) {
          return res.status(404).json({ message: 'Company information not found' });
      }

      // Generate PDF as a Buffer
      const pdfBuffer = await generatePDFGrowth(companyData._doc);

      // Upload the PDF to GridFS without saving locally
      const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "pdfs" });
      const uploadStream = bucket.openUploadStream(`ESG_Report_${Date.now()}.pdf`);

      uploadStream.end(pdfBuffer); // Upload buffer to GridFS

      uploadStream.on("finish", async () => {
          console.log(`PDF uploaded to GridFS with fileId: ${uploadStream.id}`);

          // Save reference in Report collection
          const report = new ReportGrowth({ fileId: uploadStream.id,industryEmail2 });
          await report.save();

          console.log("Report metadata saved to database:", report);

          // Send the PDF as a download
          res.setHeader("Content-Type", "application/pdf");
          res.setHeader("Content-Disposition", `attachment; filename="ESG_Report.pdf"`);
          res.send(pdfBuffer); // Send the PDF buffer directly
      });

      uploadStream.on("error", (err) => {
          console.error('Error uploading file to GridFS:', err);
          res.status(500).send('Error uploading file to GridFS');
      });
  } catch (error) {
      console.error('Error generating PDF:', error);
      res.status(500).json({ message: 'Error generating PDF' });
  }
});


server.get('/retrieve-pdfGrowth/:id', async (req, res) => {
try {
    const { id } = req.params;

    const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "pdfs" });

    res.set("Content-Type", "application/pdf");

    // Open a download stream for the file in GridFS
    bucket.openDownloadStream(new mongoose.Types.ObjectId(id)).pipe(res);
} catch (error) {
    console.error("Error retrieving PDF from GridFS:", error);
    res.status(500).send("Error retrieving PDF");
}
});

server.get("/saved-reports-all/:industryEmail", async (req, res) => {
    const { industryEmail } = req.params;
  
    if (!industryEmail) {
      return res.status(400).json({ message: "Industry email is required" });
    }
  
    try {
      const regularReports = await Report.find({ industryEmail });
      const liteReports = await ReportLite.find({ industryEmail1: industryEmail });
      const growthReports = await ReportGrowth.find({ industryEmail2: industryEmail });
  
      if (!regularReports.length && !liteReports.length && !growthReports.length) {
        return res.status(404).json({ message: "No reports found for this email", reports: [] });
      }
  
      const combinedReports = [
        ...regularReports.map((report) => ({ ...report.toObject(), type: "Master" })),
        ...liteReports.map((report) => ({ ...report.toObject(), type: "Lite" })),
        ...growthReports.map((report) => ({ ...report.toObject(), type: "Growth" })),
      ];
  
      res.status(200).json({ reports: combinedReports });
    } catch (error) {
      console.error("Error fetching saved reports:", error);
      res.status(500).json({ message: "Error fetching saved reports" });
    }
  });

  

server.get('/demo', async (req, res) => {
    const {industryEmail } = req.query;
    console.log("Received email query:", industryEmail); // Log received email

    try {
        const docs = await User.findOne({ industryEmail }).sort({ createdAt: -1 }).lean();
        console.log("Fetched documents:", docs); // Log fetched documents
        res.json(docs);
    } catch (error) {
        console.error("Error fetching data:", error);
        res.status(500).json({ error: "Error fetching data" });
    }
});

//fetch and send the data from database to frontend
server.get('/demo1', async (req, res) => {
  const {industryEmail1 } = req.query;
  console.log("Received email query:", industryEmail1); // Log received email

  try {
      const docs = await User.findOne({ industryEmail1 }).sort({ createdAt: -1 });
      console.log("Fetched documents:", docs); // Log fetched documents
      res.json(docs);
  } catch (error) {
      console.error("Error fetching data:", error);
      res.status(500).json({ error: "Error fetching data" });
  }
});

//fetch and send the data from database to frontend
server.get('/demo2', async (req, res) => {
  const {industryEmail2 } = req.query;
  console.log("Received email query:", industryEmail2); // Log received email

  try {
      const docs = await User.findOne({ industryEmail2 }).sort({ createdAt: -1 });
      console.log("Fetched documents:", docs); // Log fetched documents
      res.json(docs);
  } catch (error) {
      console.error("Error fetching data:", error);
      res.status(500).json({ error: "Error fetching data" });
  }
});

server.get('/register', async (req, res) => {
    const docs = await userRegister.find({});
    res.json(docs);
});

//sends directly mail to particular user 
// Configure Nodemailer
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

// Email endpoint
server.post("/send-email", async (req, res) => {
  const { firstName, lastName, email, message } = req.body;
  
  if (!firstName || !lastName || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }
  
  try {
    await transporter.sendMail({
      from: process.env.GMAIL_USER, // Authenticated email (required by Gmail)
      to: process.env.GMAIL_USER, // Recipient's email
      replyTo: email, // User-provided email for replies
      subject: `Message from ${firstName} ${lastName}`,
      text: `You have received a message:\n\nName: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
    
    res.status(200).json({ message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ error: "Failed to send email." });
  }
});


const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
server.post('/payment', async (req, res) => {
  const { email, reportType } = req.body; // ✅ Extract email and reportType
  console.log(email, reportType);

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  if (!reportType) {
    return res.status(400).json({ error: "Report type is required" });
  }

  try {
    const product = await stripe.products.create({
      name: "ESG-Report",
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: 100 * 100, // 100 INR
      currency: 'inr',
    });

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: price.id,
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${process.env.STRIPE_ROUTE}/success?session_id={CHECKOUT_SESSION_ID}&reportType=${reportType}`, // ✅ Added reportType to URL
      cancel_url: `${process.env.STRIPE_ROUTE}/cancel`,
      customer_email: email,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Error creating payment session:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});



server.get('/verify-payment', async (req, res) => {
  const { session_id } = req.query;

  if (!session_id) {
    return res.status(400).json({ error: "Session ID is required" });
  }

  try {
    
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status === "paid") {
     
      await transporter.sendMail({
        from: process.env.GMAIL_USER, // Sender email
        to: session.customer_email, // User's email
        subject: "Payment Successful - ESG Report",
        text: `Hello, 

        Your payment of ₹100 for the ESG Report was successful.

      
        
        Thank you for your purchase!
        
        Regards, 
        ESG Team`,
      });

      console.log(" Payment success email sent to:", session.customer_email);

      return res.status(200).json({
        paymentStatus: "paid",
        userEmail: session.customer_email,
      });

    } else {
     
      await transporter.sendMail({
        from:process.env.GMAIL_USER,
        to: session.customer_email,
        subject: "Payment Failed - ESG Report",
        text: `Hello, 

        Your payment for the ESG Report was unsuccessful. 
        
        Please try again or contact support if you need help.

        Regards, 
        ESG Team`,
      });

      console.log(" Payment failure email sent to:", session.customer_email);

      return res.status(400).json({ error: "Payment not completed" });
    }
  } catch (error) {
    console.error("Error verifying payment session:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});





const PORT = process.env.PORT || 3000; // Use the PORT from .env, or default to 3000

//Dynamic Data Integartion part
const ConversionFactor = require("./models/ConversionFactor"); // Model for conversion factors
const MaterialityFactor = require("./models/MaterialityFactor");


// Fetch all conversion factors
server.get("/api/factors", async (req, res) => {
  try {
    const factors = await ConversionFactor.find({});
    res.json(factors);
  } catch (error) {
    console.error("Error fetching conversion factors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Fetch all materialityFactors
server.get("/api/materiality" , async (req ,res) => {
  try {
    const factors = await MaterialityFactor.find({});
    res.json(factors);
   } catch (error) {
    console.error("Error fetching materiality factors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
  });

// GET conversion factors by scope
server.get("/api/factors/scope/:scope", async (req, res) => {
  const { scope } = req.params;

  try {
    const factors = await ConversionFactor.find({ scope });
    res.json(factors);
  } catch (error) {
    console.error("Error fetching conversion factors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// GET conversion factors by scope
server.get("/api/materiality/category/:category", async (req, res) => {
  const { category } = req.params;

  try {
    const factors = await MaterialityFactor.find({  esgCategory:category });
    res.json(factors);
  } catch (error) {
    console.error("Error fetching materilaity factors:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ------------------------------------------------------------------------------------


const app = express();
app.use(express.json());

server.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
