require('dotenv').config();
const mongoose = require('mongoose');

// MongoDB কানেকশন
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected for Seeding...'))
    .catch(err => console.log(err));

// মেম্বার স্কিমা
const UserSchema = new mongoose.Schema({
    memberId: { type: String, required: true, unique: true },
    password: { type: String, default: '123456' },
    name: String,
    rank: String, // puo, cuo, sergeant, corporal, lance_cpl, cadet
    phone: String,
    bloodGroup: String,
    imageUrl: String,
    totalParades: { type: Number, default: 0 },
    attendedParades: { type: Number, default: 0 }
});

const User = mongoose.model('User', UserSchema);

// আপনার ওয়েবসাইটের সকল রিয়েল মেম্বারদের লিস্ট
const members = [
    // --- COMMAND ---
    {
        memberId: "admin", 
        name: "Kazi Mohammad Anwarul Afsar Faruqui",
        rank: "puo",
        phone: "",
        password: "admin_password", 
        imageUrl: "https://ui-avatars.com/api/?name=Kazi+Mohammad&background=BB1D1D&color=fff"
    },
    {
        memberId: "24010306",
        name: "Md. Junaid",
        rank: "sergeant",
        phone: "01773422843",
        imageUrl: "https://ui-avatars.com/api/?name=Md+Junaid&background=064F2B&color=fff"
    },
    // --- CORPORALS ---
    {
        memberId: "24010301",
        name: "Shahriar Islam Limon",
        rank: "corporal",
        phone: "01575554704",
        imageUrl: "https://ui-avatars.com/api/?name=Shahriar+Islam&background=D4AF37&color=fff"
    },
    {
        memberId: "24010305",
        name: "Saim Zulfikar",
        rank: "corporal",
        phone: "01848659858",
        imageUrl: "https://ui-avatars.com/api/?name=Saim+Zulfikar&background=D4AF37&color=fff"
    },
    {
        memberId: "24010311",
        name: "Ahnaf Akib Chowdhury",
        rank: "corporal",
        phone: "01305786135",
        imageUrl: "https://ui-avatars.com/api/?name=Ahnaf+Akib&background=D4AF37&color=fff"
    },
    // --- LANCE CORPORALS ---
    {
        memberId: "24010304",
        name: "Md. Redwan Hossain Ramim",
        rank: "lance_cpl",
        phone: "01719197034",
        imageUrl: "https://ui-avatars.com/api/?name=Redwan+Hossain&background=9ca3af&color=fff"
    },
    {
        memberId: "24010308",
        name: "Md. Ayub Khan",
        rank: "lance_cpl",
        phone: "01712220523",
        imageUrl: "https://ui-avatars.com/api/?name=Ayub+Khan&background=9ca3af&color=fff"
    },
    {
        memberId: "24010310",
        name: "Jubayer Ahmed Bin Jashim",
        rank: "lance_cpl",
        phone: "01770991901",
        imageUrl: "https://ui-avatars.com/api/?name=Jubayer+Ahmed&background=9ca3af&color=fff"
    },
    // --- CADETS (Batch 25) ---
    {
        memberId: "25010301",
        name: "Wakil Ibne Amin",
        rank: "cadet",
        phone: "01721144918",
        imageUrl: "https://ui-avatars.com/api/?name=Wakil+Ibne+Amin&background=random"
    },
    {
        memberId: "25010302",
        name: "Md. Tahsin Khan",
        rank: "cadet",
        phone: "01776478445",
        imageUrl: "https://ui-avatars.com/api/?name=Tahsin+Khan&background=random"
    },
    {
        memberId: "25010303",
        name: "Safwan Ahmed",
        rank: "cadet",
        phone: "01948609350",
        imageUrl: "https://ui-avatars.com/api/?name=Safwan+Ahmed&background=random"
    },
    {
        memberId: "25010304",
        name: "Md. Hasanul Islam",
        rank: "cadet",
        phone: "01400685557",
        imageUrl: "https://ui-avatars.com/api/?name=Hasanul+Islam&background=random"
    },
    {
        memberId: "25010305",
        name: "Md. Junaid Sarkar",
        rank: "cadet",
        phone: "01751716430",
        imageUrl: "https://ui-avatars.com/api/?name=Junaid+Sarkar&background=random"
    },
    {
        memberId: "25010306",
        name: "Md. Tamjid Al Imran",
        rank: "cadet",
        phone: "01623725346",
        imageUrl: "https://ui-avatars.com/api/?name=Tamjid+Al+Imran&background=random"
    },
    {
        memberId: "25010307",
        name: "Mehrab Hasan Purno",
        rank: "cadet",
        phone: "01343816837",
        imageUrl: "https://ui-avatars.com/api/?name=Mehrab+Hasan&background=random"
    },
    {
        memberId: "25010308",
        name: "Md. Mashrafi Pramanik",
        rank: "cadet",
        phone: "01786769094",
        imageUrl: "https://ui-avatars.com/api/?name=Mashrafi+Pramanik&background=random"
    },
    {
        memberId: "25010309",
        name: "Md. Jubayer Ahmed",
        rank: "cadet",
        phone: "01622914847",
        imageUrl: "https://ui-avatars.com/api/?name=Jubayer+Ahmed&background=random"
    },
    {
        memberId: "25010310",
        name: "Sajid Abdullah Moaz",
        rank: "cadet",
        phone: "01853373452",
        imageUrl: "https://ui-avatars.com/api/?name=Sajid+Abdullah&background=random"
    },
    {
        memberId: "25010311",
        name: "Junaid Mazumder",
        rank: "cadet",
        phone: "01606965040",
        imageUrl: "https://ui-avatars.com/api/?name=Junaid+Mazumder&background=random"
    },
    {
        memberId: "25010312",
        name: "G. M. Rakin Mahmud",
        rank: "cadet",
        phone: "01966294445",
        imageUrl: "https://ui-avatars.com/api/?name=Rakin+Mahmud&background=random"
    },
    {
        memberId: "25010313",
        name: "Mohammad Anas",
        rank: "cadet",
        phone: "01824912228",
        imageUrl: "https://ui-avatars.com/api/?name=Mohammad+Anas&background=random"
    },
    {
        memberId: "25010314",
        name: "Md. Tuhin Mollick",
        rank: "cadet",
        phone: "01303589754",
        imageUrl: "https://ui-avatars.com/api/?name=Tuhin+Mollick&background=random"
    },
    {
        memberId: "25010315",
        name: "Md. Sheikh Sadi Mukul",
        rank: "cadet",
        phone: "01537217365",
        imageUrl: "https://ui-avatars.com/api/?name=Sadi+Mukul&background=random"
    },
    {
        memberId: "25010316",
        name: "Partho Protim Roy",
        rank: "cadet",
        phone: "01987059541",
        imageUrl: "https://ui-avatars.com/api/?name=Partho+Protim&background=random"
    },
    {
        memberId: "25010317",
        name: "A. J. M. Nurnobi",
        rank: "cadet",
        phone: "01928777475",
        imageUrl: "https://ui-avatars.com/api/?name=AJM+Nurnobi&background=random"
    },
    {
        memberId: "25010318",
        name: "Abdur Rahman Ibne Hasan",
        rank: "cadet",
        phone: "01572922319",
        imageUrl: "https://ui-avatars.com/api/?name=Abdur+Rahman&background=random"
    },
    {
        memberId: "25010319",
        name: "A. K. M. Izbad Labib",
        rank: "cadet",
        phone: "01304462962",
        imageUrl: "https://ui-avatars.com/api/?name=Izbad+Labib&background=random"
    },
    {
        memberId: "25010320",
        name: "Md. Najiat Jahan Siam",
        rank: "cadet",
        phone: "01345613230",
        imageUrl: "https://ui-avatars.com/api/?name=Najiat+Jahan&background=random"
    },
    {
        memberId: "25010321",
        name: "Abid Ul Haque",
        rank: "cadet",
        phone: "01794169080",
        imageUrl: "https://ui-avatars.com/api/?name=Abid+Ul+Haque&background=random"
    },
    {
        memberId: "25010322",
        name: "Ahmad Ahsan Sayeed",
        rank: "cadet",
        phone: "01816446509",
        imageUrl: "https://ui-avatars.com/api/?name=Ahmad+Ahsan&background=random"
    },
    {
        memberId: "25010323",
        name: "Afnan Khan Utsho",
        rank: "cadet",
        phone: "01322299731",
        imageUrl: "https://ui-avatars.com/api/?name=Afnan+Khan&background=random"
    },
    {
        memberId: "25010324",
        name: "Tahsin Aryan Monon",
        rank: "cadet",
        phone: "01715922235",
        imageUrl: "https://ui-avatars.com/api/?name=Tahsin+Aryan&background=random"
    }
];

const seedDB = async () => {
    try {
        await User.deleteMany({});
        console.log("Old data cleared!");

        await User.insertMany(members);
        console.log(`✅ Successfully seeded ${members.length} members!`);
        
        mongoose.connection.close();
    } catch (error) {
        console.log("Seeding Error:", error);
    }
};

seedDB();