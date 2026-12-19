import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
    // field -> schemaOptions
    name: {
        type: String,
        required: [true, 'A category must have a name'],
        unique: true,
        trim: true,
        minLength: [3, 'Category name must be at least 3 characters'],
        maxLength: [50, 'Category name cannot exceed 50 characters'],
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trime: true,
    },
    description: {
        type: String,
        maxLength: [300, 'Description cannot exceed 300 characters'],
    },
    thumbnail: String,
    isActive: {
        type: Boolean,
        default: true,
    },
});

const Category = mongoose.Model('Category', categorySchema);

export default Category;
