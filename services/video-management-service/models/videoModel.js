import mongoose from 'mongoose';

const videoScehma = new mongoose.Schema({
    // schema options
});

const Video = mongoose.Model('Video', videoScehma);

export default Video;
