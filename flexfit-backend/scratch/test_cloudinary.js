require('dotenv').config();
const cloudinary = require('cloudinary').v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key:    process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log('\n🔍 Checking Cloudinary credentials...');
console.log('   Cloud Name :', process.env.CLOUDINARY_CLOUD_NAME);
console.log('   API Key    :', process.env.CLOUDINARY_API_KEY ? '✅ set' : '❌ missing');
console.log('   API Secret :', process.env.CLOUDINARY_API_SECRET ? '✅ set' : '❌ missing');

cloudinary.api.ping()
    .then(() => {
        console.log('\n✅ SUCCESS — Cloudinary is connected and working!');
        console.log('   Your team members can now see all uploaded images.\n');
    })
    .catch((err) => {
        console.error('\n❌ FAILED — Cloudinary connection error:');
        console.error('  ', err.error?.message || err.message);
        console.error('\n   → Double-check your CLOUDINARY_CLOUD_NAME, API_KEY and API_SECRET in .env\n');
    });
