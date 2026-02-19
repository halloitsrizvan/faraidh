import mongoose from 'mongoose';

const PackageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name for this package.'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    description: {
        type: String,
        required: [true, 'Please provide a description for this package.'],
        maxlength: [200, 'Description cannot be more than 200 characters'],
    },
    price: {
        type: Number,
        required: [true, 'Please provide a price.'],
    },
});

export default mongoose.models.Package || mongoose.model('Package', PackageSchema);
