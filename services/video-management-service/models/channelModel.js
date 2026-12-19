import mongoose from 'mongoose';

const channelSchema = new mongoose.Schema({
    // field -> schemaOptions
    ownerId: {
        // here we can't refer to user because user is in a different service and this is a cross service refrence
        type: mongoose.Schema.Types.ObjectId,
        unique: true,
        required: true,
    },
    name: {
        type: String,
        unique: true,
        required: [true, 'a channel must have a name'],
        minLength: [10, 'Please name the channel atleast 10 char long'],
    },
    description: {
        type: String,
        required: [true, 'please sepcify about the channel'],
        minLength: [40, 'Please write the proper and meaningful description'],
    },
    bannerPhoto: {
        type: String,
    },
    photo: {
        type: String,
        required: [true, 'please use a channel a logo'],
    },
});

const Channel = mongoose.Model('Category', channelSchema);

export default Channel;
