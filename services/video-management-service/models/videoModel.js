import mongoose from 'mongoose';

const videoScehma = new mongoose.Schema({
    // field: schema options
    channelId: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, 'A video must belongs to a channel'],
        ref: 'Channel',
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
    },
    title: {
        type: String,
        required: [true, 'A video must have a title'],
        minLength: [15, 'Write atleast 15 charachters long title'],
        maxLength: [150, 'Dont write too much long title'],
    },
    description: {
        type: String,
        required: [true, 'please write the description first'],
        minLength: [50, 'write a proper description with min 50 words'],
    },
    likes: {
        type: Number,
        min: 0,
        default: 0,
    },
    views: {
        type: Number,
        min: 0,
        default: 0,
    },
    commentCount: {
        type: Number,
        min: 0,
        default: 0,
    },
    thumbnail: {
        type: String,
        required: [true, 'there should be a thumbnail for a video'],
    },
    languages: [String],
    visibility: {
        type: String,
        enum: ['public', 'private', 'unlisted'],
        default: 'public',
    },
    duration: Number,
    createdAt: {
        type: Date,
        default: Date.now(),
        select: false,
    },
    updatedAt: Date,
});

const Video = mongoose.Model('Video', videoScehma);

export default Video;
