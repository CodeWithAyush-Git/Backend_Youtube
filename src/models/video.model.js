import mongoose from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema = new Schema({
    
    // metadata about the video
        title: {
         type: String,
         required: true,
        },
        description: {
        type: String,
        required: true, 
        },
        thumbnail:{ 
        type: String, // cloudinary public_id or URL
        required:true,
        },
        videoFile:{ 
        type: String, // cloudinary public_id or URL
        required:true,  
        },
        duration: {
        type: Number, // duration in seconds
            required: true,
        },
        views:{ 
        type: Number, // cloudinary public_id or URL
        default: 0,  
        },
        isPublished : { 
        type: Boolean,
        default: true,
        },
        owner:{ 
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
});

videoSchema.plugin(mongooseAggregatePaginate);

export const Video = mongoose.model("Video", videoSchema);      