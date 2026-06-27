const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // ഫോട്ടോ സൈസ് വലുതാണെങ്കിൽ സപ്പോർട്ട് ചെയ്യാൻ

// നിങ്ങളുടെ MongoDB ലിങ്ക് ഇവിടെ നൽകണം (Render-ൽ Environment Variable ആയി നൽകുന്നതാണ് സുരക്ഷിതം)
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://<username>:<password>@cluster.mongodb.net/idpedia?retryWrites=true&w=majority";

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Connection Error: ", err));

// ഡാറ്റാബേസ് മോഡൽ (എന്തൊക്കെ ഡാറ്റ സേവ് ചെയ്യണം എന്ന് തീരുമാനിക്കുന്നത്)
const MemberSchema = new mongoose.Schema({
    name: String,
    department: String,
    gender: String,
    idno: String,
    mobile: String,
    place: String,
    photo: String
});

const Member = mongoose.model('Member', MemberSchema);

// ഡാറ്റ സേവ് ചെയ്യാനുള്ള API (POST)
app.post('/api/members', async (req, res) => {
    try {
        const newMember = new Member(req.body);
        await newMember.save();
        res.status(201).json({ message: "Data Saved Successfully" });
    } catch (error) {
        res.status(500).json({ error: "Failed to save data" });
    }
});

// ഡാറ്റ തിരികെ എടുക്കാനുള്ള API (GET)
app.get('/api/members', async (req, res) => {
    try {
        const members = await Member.find().sort({ _id: -1 }); // ഏറ്റവും പുതിയത് ആദ്യം കാണിക്കാൻ
        res.status(200).json(members);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch data" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));